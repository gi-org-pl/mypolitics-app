import { act, renderHook } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  RESULT_OVERDUE_MS,
  RESULT_READ_INTERVAL_MS,
  RESULT_WAIT_MS,
  RESULT_WAIT_TRIES,
} from "@/constants/survey";
import { createResult } from "@/services/api/client/createResult";
import { findNewerSurveyId } from "@/services/api/client/findNewerSurveyId";
import { getResult } from "@/services/api/client/getResult";
import {
  CreateResultOutcome,
  type ResultLoadResult,
  ResultLoadStatus,
  type Survey,
  SurveyResultState,
} from "@/types/survey";
import { buildResultInput } from "@/utils/survey/result/buildResultInput";
import { canReset } from "@/utils/survey/session/canReset";
import { createLocalSessionStore } from "@/utils/survey/session/createLocalSessionStore";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";
import { useSurveySession } from "@/utils/survey/session/useSurveySession";
import { createResultLoad } from "@/utils/vitest/survey/createResultLoad";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { CREATE_RESULT_TIMEOUT_MS } from "../SurveyQuestionnaireResultsCalculation.constants";
import { HandInState } from "../SurveyQuestionnaireResultsCalculation.types";
import { useResultHandIn } from "./useResultHandIn";

vi.mock("@/services/api/client/createResult");
vi.mock("@/services/api/client/findNewerSurveyId");
vi.mock("@/services/api/client/getResult");

const createResultMock = vi.mocked(createResult);
const findNewerSurveyIdMock = vi.mocked(findNewerSurveyId);
const getResultMock = vi.mocked(getResult);

// It names no survey, so the app cannot calculate it either.
const toResult = (isCalculated: boolean): ResultLoadResult =>
  createResultLoad({ isCalculated });

// A hand-in the API refuses and does not store.
const refuseHandIn = () => {
  createResultMock.mockResolvedValue(CreateResultOutcome.Refused);
  getResultMock.mockResolvedValue({ status: ResultLoadStatus.NotFound });
};

// The same for the first hand-in only.
const refuseFirstHandIn = () => {
  createResultMock.mockResolvedValueOnce(CreateResultOutcome.Refused);
  getResultMock.mockResolvedValueOnce({ status: ResultLoadStatus.NotFound });
};

// A hand-in that the test answers by hand.
const holdHandIn = () => {
  let answer: (outcome: CreateResultOutcome) => void = () => undefined;

  createResultMock.mockImplementationOnce(
    () =>
      new Promise<CreateResultOutcome>((resolve) => {
        answer = resolve;
      }),
  );

  return (outcome: CreateResultOutcome) =>
    act(async () => {
      answer(outcome);
      await vi.advanceTimersByTimeAsync(0);
    });
};

const pass = (milliseconds: number) =>
  act(() => vi.advanceTimersByTimeAsync(milliseconds));

const renderHandIn = () => {
  // The stores live as long as the module does: a quiz of its own.
  const survey: Survey = createSurvey({
    id: crypto.randomUUID(),
    projectId: "p1",
    createdAt: "2026-02-01T10:00:00.000Z",
  });
  const session = {
    ...createStartedSession(survey, survey.questions.length),
    phase: "results-calculation" as const,
  };

  getSurveySessionStore(survey).setState(session, true);

  const view = renderHook(
    ({ run }) => {
      const api = useSurveySession(survey);
      const { state, newerSurveyId } = useResultHandIn(
        { survey, session: api },
        run,
      );

      return { session: api.session, handIn: state, newerSurveyId };
    },
    { initialProps: { run: 0 } },
  );

  return { ...view, survey, input: buildResultInput(survey, session) };
};

describe("useResultHandIn()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // jsdom tells other windows of every write to the storage with a timer of
    // its own, which the counts of timers below would take for the hand-in.
    // Nothing here reads the stored record.
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => undefined);
    createResultMock.mockResolvedValue(CreateResultOutcome.Stored);
    getResultMock.mockResolvedValue(toResult(false));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.resetAllMocks();
    vi.restoreAllMocks();
    sessionStorage.clear();
  });

  describe("when a run starts", () => {
    it("sends the hand-in of the session once, with a time limit of 10 seconds", async () => {
      const answer = holdHandIn();
      const { input, rerender } = renderHandIn();

      rerender({ run: 0 });

      expect(CREATE_RESULT_TIMEOUT_MS).toBe(10_000);
      expect(createResultMock).toHaveBeenCalledTimes(1);
      expect(createResultMock).toHaveBeenCalledWith(input, {
        signal: expect.any(AbortSignal),
        timeoutMs: CREATE_RESULT_TIMEOUT_MS,
      });
      expect(getResultMock).not.toHaveBeenCalled();

      await answer(CreateResultOutcome.Stored);
    });

    it("sets the result state to sending", async () => {
      const answer = holdHandIn();
      const { result } = renderHandIn();

      expect(result.current.handIn).toBe(HandInState.Sending);
      expect(result.current.session.resultState).toBe(
        SurveyResultState.Sending,
      );

      await answer(CreateResultOutcome.Stored);
    });
  });

  describe("given a stored result", () => {
    it("sets the result state to created and reads the result at once", async () => {
      const answer = holdHandIn();
      const { result, input } = renderHandIn();

      await answer(CreateResultOutcome.Stored);

      expect(result.current.handIn).toBe(HandInState.Created);
      expect(result.current.session.resultState).toBe(
        SurveyResultState.Created,
      );
      expect(getResultMock).toHaveBeenCalledTimes(1);
      expect(getResultMock).toHaveBeenCalledWith(input.sessionId, {
        signal: expect.any(AbortSignal),
      });
    });

    it("reads again a second after each read has answered, never two at a time", async () => {
      let answerRead: (result: ResultLoadResult) => void = () => undefined;

      getResultMock.mockImplementationOnce(
        () =>
          new Promise<ResultLoadResult>((resolve) => {
            answerRead = resolve;
          }),
      );
      renderHandIn();
      await pass(RESULT_READ_INTERVAL_MS * 3);

      expect(getResultMock).toHaveBeenCalledTimes(1);

      answerRead(toResult(false));
      await pass(RESULT_READ_INTERVAL_MS - 1);

      expect(getResultMock).toHaveBeenCalledTimes(1);

      await pass(1);

      expect(RESULT_READ_INTERVAL_MS).toBe(1000);
      expect(getResultMock).toHaveBeenCalledTimes(2);
    });

    it("keeps reading while the result is not calculated", async () => {
      const { result } = renderHandIn();

      await pass(RESULT_READ_INTERVAL_MS * 5);

      expect(getResultMock).toHaveBeenCalledTimes(6);
      expect(result.current.handIn).toBe(HandInState.Created);
      expect(result.current.session.resultState).toBe(
        SurveyResultState.Created,
      );
    });

    it("sets the result state to calculated and stops reading", async () => {
      getResultMock
        .mockResolvedValueOnce(toResult(false))
        .mockResolvedValueOnce(toResult(true));

      const { result } = renderHandIn();

      await pass(RESULT_READ_INTERVAL_MS);

      expect(result.current.handIn).toBe(HandInState.Calculated);
      expect(result.current.session.resultState).toBe(
        SurveyResultState.Calculated,
      );
      expect(vi.getTimerCount()).toBe(0);

      await pass(RESULT_WAIT_MS);

      expect(getResultMock).toHaveBeenCalledTimes(2);
      expect(result.current.handIn).toBe(HandInState.Calculated);
    });
  });

  describe("given an unreachable API", () => {
    it("sends the same hand-in once more by itself", async () => {
      const answerFirst = holdHandIn();
      const answerSecond = holdHandIn();
      const { result } = renderHandIn();

      await answerFirst(CreateResultOutcome.Unreachable);

      expect(result.current.handIn).toBe(HandInState.Sending);
      expect(result.current.session.resultState).toBe(
        SurveyResultState.Sending,
      );
      expect(createResultMock).toHaveBeenCalledTimes(2);
      expect(createResultMock.mock.calls[1]).toEqual(
        createResultMock.mock.calls[0],
      );

      await answerSecond(CreateResultOutcome.Stored);
    });

    it("carries on when the second try is stored", async () => {
      createResultMock.mockResolvedValueOnce(CreateResultOutcome.Unreachable);

      const { result } = renderHandIn();

      await pass(0);

      expect(createResultMock).toHaveBeenCalledTimes(2);
      expect(result.current.handIn).toBe(HandInState.Created);
      expect(result.current.session.resultState).toBe(
        SurveyResultState.Created,
      );
      expect(getResultMock).toHaveBeenCalledTimes(1);
    });

    it("ends not-saved and sets the result state to failed when the second try fails", async () => {
      createResultMock.mockResolvedValue(CreateResultOutcome.Unreachable);

      const { result } = renderHandIn();

      await pass(RESULT_WAIT_MS);

      expect(createResultMock).toHaveBeenCalledTimes(2);
      expect(result.current.handIn).toBe(HandInState.NotSaved);
      expect(result.current.session.resultState).toBe(SurveyResultState.Failed);
      expect(getResultMock).not.toHaveBeenCalled();
      expect(findNewerSurveyIdMock).not.toHaveBeenCalled();
    });
  });

  describe("given a refused hand-in", () => {
    it("ends not-saved with no second try", async () => {
      refuseHandIn();

      const { result } = renderHandIn();

      await pass(RESULT_WAIT_MS);

      expect(createResultMock).toHaveBeenCalledTimes(1);
      expect(result.current.handIn).toBe(HandInState.NotSaved);
      expect(result.current.session.resultState).toBe(SurveyResultState.Failed);
      expect(getResultMock).toHaveBeenCalledTimes(1);
    });

    it("carries on when the API has the result all the same", async () => {
      createResultMock.mockResolvedValue(CreateResultOutcome.Refused);
      getResultMock.mockResolvedValue(toResult(true));

      const { result } = renderHandIn();

      await pass(0);

      expect(result.current.handIn).toBe(HandInState.Calculated);
      expect(findNewerSurveyIdMock).not.toHaveBeenCalled();
    });
  });

  describe("given a refused hand-in to a quiz with a newer version", () => {
    beforeEach(() => {
      refuseHandIn();
      findNewerSurveyIdMock.mockResolvedValue("v3");
    });

    it("ends replaced with that version, and leaves reset off", async () => {
      const { result, survey } = renderHandIn();

      await pass(RESULT_WAIT_MS);

      expect(result.current.handIn).toBe(HandInState.Replaced);
      expect(result.current.newerSurveyId).toBe("v3");
      expect(canReset(result.current.session)).toBe(false);
      expect(createResultMock).toHaveBeenCalledTimes(1);
      expect(findNewerSurveyIdMock).toHaveBeenCalledTimes(1);
      expect(findNewerSurveyIdMock).toHaveBeenCalledWith(
        {
          id: survey.id,
          projectId: survey.projectId,
          createdAt: survey.createdAt,
        },
        {
          signal: expect.any(AbortSignal),
          timeoutMs: CREATE_RESULT_TIMEOUT_MS,
        },
      );
    });

    it("ignores the version when unmounted while it is looked for", async () => {
      let answer: (surveyId: string) => void = () => undefined;

      findNewerSurveyIdMock.mockReturnValue(
        new Promise((resolve) => {
          answer = resolve;
        }),
      );

      const { result, unmount } = renderHandIn();

      await pass(0);

      expect(result.current.handIn).toBe(HandInState.Sending);

      unmount();
      answer("v3");
      await pass(0);

      expect(result.current.session.resultState).toBe(
        SurveyResultState.Sending,
      );
    });
  });

  describe("given a stored result the API does not calculate", () => {
    it("is calculated in the app after the last try, and stops reading", async () => {
      const { result, survey } = renderHandIn();

      getResultMock.mockResolvedValue(
        createResultLoad({ surveyId: survey.id }),
      );

      await pass(RESULT_OVERDUE_MS - 1);

      expect(result.current.handIn).toBe(HandInState.Created);

      await pass(1);
      await act(() => vi.dynamicImportSettled());

      expect(result.current.handIn).toBe(HandInState.Calculated);
      expect(result.current.session.resultState).toBe(
        SurveyResultState.Calculated,
      );
      expect(vi.getTimerCount()).toBe(0);

      await pass(RESULT_WAIT_MS);

      expect(getResultMock).toHaveBeenCalledTimes(RESULT_WAIT_TRIES);
    });
  });

  describe("given a stored result that cannot be calculated", () => {
    it("ends not-ready, sets the result state to failed and stops reading", async () => {
      const { result } = renderHandIn();

      await pass(RESULT_OVERDUE_MS - 1);

      expect(result.current.handIn).toBe(HandInState.Created);

      await pass(1);

      expect(result.current.handIn).toBe(HandInState.NotReady);
      expect(result.current.session.resultState).toBe(SurveyResultState.Failed);
      expect(vi.getTimerCount()).toBe(0);

      await pass(RESULT_WAIT_MS);

      expect(getResultMock).toHaveBeenCalledTimes(RESULT_WAIT_TRIES);
    });
  });

  describe("when a new run starts after a failure", () => {
    it("is sending from the render that starts it", async () => {
      refuseFirstHandIn();

      const { result, rerender } = renderHandIn();

      await pass(0);

      expect(result.current.handIn).toBe(HandInState.NotSaved);

      const answer = holdHandIn();

      rerender({ run: 1 });

      expect(result.current.handIn).toBe(HandInState.Sending);
      expect(result.current.session.resultState).toBe(
        SurveyResultState.Sending,
      );

      await answer(CreateResultOutcome.Stored);

      expect(result.current.handIn).toBe(HandInState.Created);
    });

    it("sends the same hand-in again", async () => {
      refuseFirstHandIn();

      const { result, input, rerender } = renderHandIn();

      await pass(0);
      rerender({ run: 1 });
      await pass(0);

      expect(createResultMock).toHaveBeenCalledTimes(2);
      expect(createResultMock.mock.calls[1][0]).toBe(
        createResultMock.mock.calls[0][0],
      );
      expect(createResultMock.mock.calls[1][0]).toEqual(input);
      expect(result.current.handIn).toBe(HandInState.Created);
    });

    it("waits for the result as long again", async () => {
      const { result, rerender } = renderHandIn();

      await pass(RESULT_OVERDUE_MS);

      expect(result.current.handIn).toBe(HandInState.NotReady);

      rerender({ run: 1 });
      await pass(RESULT_OVERDUE_MS - 1);

      // The result exists already: the hand-in is answered "stored" again.
      expect(createResultMock).toHaveBeenCalledTimes(2);
      expect(result.current.handIn).toBe(HandInState.Created);
      expect(result.current.session.resultState).toBe(
        SurveyResultState.Created,
      );

      await pass(1);

      expect(result.current.handIn).toBe(HandInState.NotReady);
      expect(result.current.session.resultState).toBe(SurveyResultState.Failed);
    });
  });

  describe("when unmounted during a run", () => {
    it("cancels the hand-in and ignores its outcome", async () => {
      const answer = holdHandIn();
      const { result, unmount } = renderHandIn();
      const signal = createResultMock.mock.calls[0][1]?.signal;

      expect(signal?.aborted).toBe(false);

      unmount();

      expect(signal?.aborted).toBe(true);

      await answer(CreateResultOutcome.Stored);

      expect(result.current.session.resultState).toBe(
        SurveyResultState.Sending,
      );
      expect(getResultMock).not.toHaveBeenCalled();
      expect(vi.getTimerCount()).toBe(0);
    });

    it("cancels the hand-in and the reads and leaves no timer running", async () => {
      const { result, unmount } = renderHandIn();

      await pass(RESULT_READ_INTERVAL_MS);

      const reads = getResultMock.mock.calls.length;
      const signal = getResultMock.mock.calls[0][1]?.signal;

      expect(vi.getTimerCount()).toBeGreaterThan(0);

      unmount();

      expect(createResultMock.mock.calls[0][1]?.signal?.aborted).toBe(true);
      expect(signal?.aborted).toBe(true);
      expect(vi.getTimerCount()).toBe(0);

      await pass(RESULT_WAIT_MS);

      expect(getResultMock).toHaveBeenCalledTimes(reads);
      expect(result.current.session.resultState).toBe(
        SurveyResultState.Created,
      );
    });
  });

  describe("given a local run", () => {
    const renderLocalHandIn = () => {
      const survey: Survey = createSurvey({ id: crypto.randomUUID() });
      const store = createLocalSessionStore(survey);

      store.setState(
        {
          ...createStartedSession(survey, survey.questions.length),
          phase: "results-calculation",
        },
        true,
      );

      return renderHook(
        ({ run }) => {
          const api = useSurveySession(survey);

          return {
            session: api.session,
            handIn: useResultHandIn({ survey, session: api }, run).state,
          };
        },
        {
          initialProps: { run: 0 },
          wrapper: ({ children }: { children: ReactNode }) =>
            createElement(LocalSessionContext, { value: store }, children),
        },
      );
    };

    it("is calculated at once, with the result state set to calculated", () => {
      const { result } = renderLocalHandIn();

      expect(result.current.handIn).toBe(HandInState.Calculated);
      expect(result.current.session.resultState).toBe(
        SurveyResultState.Calculated,
      );
    });

    it("hands nothing in and reads nothing", async () => {
      const { rerender } = renderLocalHandIn();

      rerender({ run: 1 });
      await pass(RESULT_WAIT_MS);

      expect(createResultMock).not.toHaveBeenCalled();
      expect(getResultMock).not.toHaveBeenCalled();
      expect(vi.getTimerCount()).toBe(0);
    });
  });
});
