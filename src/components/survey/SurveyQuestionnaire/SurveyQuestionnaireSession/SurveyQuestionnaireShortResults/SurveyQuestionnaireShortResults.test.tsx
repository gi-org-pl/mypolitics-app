import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getResult } from "@/services/api/client/getResult";
import {
  ResultLoadStatus,
  type Survey,
  type SurveyPhaseContentProps,
} from "@/types/survey";
import {
  moduleQuiz,
  moduleQuizResult,
} from "@/utils/result-modules/resolveResult.fixtures";
import { createLocalSessionStore } from "@/utils/survey/session/createLocalSessionStore";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";
import { createResultLoad } from "@/utils/vitest/survey/createResultLoad";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { renderPhaseContent } from "@/utils/vitest/survey/renderPhaseContent";

import { SurveyQuestionnaireShortResults } from "./SurveyQuestionnaireShortResults";

vi.mock("@/services/api/client/getResult");

// Stored long ago, so it is not waited for. It names no survey.
const NEVER_CALCULATED = {
  answers: moduleQuizResult.answers,
  createdAt: "2025-01-01T21:36:58Z",
};

const getResultMock = vi.mocked(getResult);

// The stores live as long as the module does: a quiz of its own.
const createQuiz = (overrides: Partial<Survey> = {}): Survey => ({
  ...moduleQuiz,
  id: crypto.randomUUID(),
  ...overrides,
});

const renderPhase = (
  survey = createQuiz(),
  Content: (
    props: SurveyPhaseContentProps,
  ) => React.ReactNode = SurveyQuestionnaireShortResults,
) =>
  renderPhaseContent(Content, survey, {
    ...createStartedSession(survey),
    phase: "short-results",
  });

const settle = () => act(async () => undefined);
const getCard = () => screen.queryByTestId("short-results-card");
const press = (name: string) =>
  act(async () => {
    fireEvent.click(screen.getByRole("button", { name }));
  });

describe("<SurveyQuestionnaireShortResults />", () => {
  beforeEach(() => {
    getResultMock.mockResolvedValue(
      createResultLoad({ ...moduleQuizResult, isCalculated: true }),
    );
  });

  afterEach(() => {
    vi.resetAllMocks();
    sessionStorage.clear();
  });

  describe("given a stored result", () => {
    it("reads the result of the session and shows its card", async () => {
      const { getSession, onLeave } = renderPhase();

      expect(getCard()).not.toBeInTheDocument();
      await settle();

      expect(getResultMock).toHaveBeenCalledWith(
        getSession().id,
        expect.anything(),
      );
      expect(getCard()).toBeInTheDocument();
      expect(onLeave).not.toHaveBeenCalled();
    });

    it("puts the marking on the card by the tags of the quiz", async () => {
      renderPhase(createQuiz({ tags: ["funding-fm"] }));
      await settle();

      expect(screen.getByTestId("short-results-funding")).toBeInTheDocument();
    });

    it("puts none on the card of a quiz without a funding tag", async () => {
      renderPhase(createQuiz({ tags: ["world"] }));
      await settle();

      expect(getCard()).toBeInTheDocument();
      expect(
        screen.queryByTestId("short-results-funding"),
      ).not.toBeInTheDocument();
    });

    it("opens the full result from its action", async () => {
      const { onLeave } = renderPhase();

      await settle();
      await press("Zobacz pełne wyniki");

      expect(onLeave).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a result the API stored and never calculated", () => {
    it("shows the card of the scores calculated here", async () => {
      const survey = createQuiz();

      getResultMock.mockResolvedValue(
        createResultLoad({ ...NEVER_CALCULATED, surveyId: survey.id }),
      );
      renderPhase(survey);

      await waitFor(() => expect(getCard()).toBeInTheDocument());
    });
  });

  describe("given a result that cannot be read", () => {
    it("says so, and reads it again when asked", async () => {
      getResultMock.mockResolvedValueOnce({ status: ResultLoadStatus.Failed });
      renderPhase();
      await settle();

      expect(getCard()).not.toBeInTheDocument();

      await press("Spróbuj ponownie");

      expect(getCard()).toBeInTheDocument();
    });

    it("takes a result that cannot be calculated for one", async () => {
      getResultMock.mockResolvedValue(createResultLoad(NEVER_CALCULATED));
      renderPhase();
      await settle();

      expect(
        screen.getByRole("button", { name: "Spróbuj ponownie" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a quiz that fills no part of the card", () => {
    it("opens the full result at once, once", async () => {
      const { onLeave } = renderPhase(createQuiz({ resultModules: [] }));

      await settle();

      expect(onLeave).toHaveBeenCalledTimes(1);
      expect(getCard()).not.toBeInTheDocument();
    });
  });

  describe("when the phase goes before the result is read", () => {
    it("drops the read", async () => {
      const { unmount } = renderPhase();
      const [, options] = getResultMock.mock.calls[0];

      unmount();
      await settle();

      expect(options?.signal?.aborted).toBe(true);
    });
  });

  describe("given a local run", () => {
    it("calculates the card from the answers and reads nothing", async () => {
      const survey = createQuiz();
      const store = createLocalSessionStore(survey);

      renderPhase(survey, (props) => (
        <LocalSessionContext value={store}>
          <SurveyQuestionnaireShortResults {...props} />
        </LocalSessionContext>
      ));
      await settle();

      expect(getResultMock).not.toHaveBeenCalled();
      expect(getCard()).toBeInTheDocument();
    });
  });
});
