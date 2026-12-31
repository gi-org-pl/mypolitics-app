import { act, renderHook } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SURVEY_SESSION_CONFIG } from "@/constants/survey";
import {
  type DemographicsValues,
  type Survey,
  SurveyResultState,
} from "@/types/survey";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { readRememberedDemographics } from "@/utils/survey/remembered-demographics/readRememberedDemographics";
import { rememberDemographics } from "@/utils/survey/remembered-demographics/rememberDemographics";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSurveyCategory } from "@/utils/vitest/survey/createSurveyCategory";

import { createLocalSessionStore } from "./createLocalSessionStore";
import { getSessionStorageKey } from "./getSessionStorageKey";
import { getSurveySessionStore } from "./getSurveySessionStore";
import { LocalSessionContext } from "./localSessionContext";
import { useSurveySession } from "./useSurveySession";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

const COMPLETE: DemographicsValues = {
  age: "105",
  gender: "female",
  residenceAreaSize: "village",
  education: "higher",
};

// The stores live as long as the module does, so every test takes a quiz of
// its own.
const createQuiz = (): Survey => createSurvey({ id: crypto.randomUUID() });

const readRecord = (survey: Survey): string | null =>
  localStorage.getItem(getSessionStorageKey(survey.id));

const renderSession = (survey: Survey) =>
  renderHook(({ quiz }) => useSurveySession(quiz), {
    initialProps: { quiz: survey },
  });

describe("useSurveySession()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    vi.mocked(sendPosthogEvent).mockClear();
  });

  describe("when an option of the quiz is used", () => {
    it("tells analytics which and its new value, and of the new start", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => result.current.turnCheckpointsOff());
      act(() => result.current.turnCheckpointsOn());
      act(() => result.current.reset());

      expect(vi.mocked(sendPosthogEvent).mock.calls).toEqual([
        ["quiz_setting_changed", { setting: "checkpoints", value: "off" }],
        ["quiz_setting_changed", { setting: "checkpoints", value: "on" }],
        ["quiz_restarted", { quiz: survey.id }],
      ]);
    });
  });

  describe("when the screen takes a quiz", () => {
    it("returns the session of the quiz, in its first phase", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      expect(result.current.session).toEqual(
        getSurveySessionStore(survey).getState(),
      );
      expect(result.current.session.phase).toBe("category-select");
    });

    it("returns the session and applies each action to it", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => result.current.setCategories(["ecology"]));
      expect(result.current.session.prioritizedCategoryIds).toEqual([
        "ecology",
      ]);

      act(() => result.current.confirmCategories());
      expect(result.current.session.phase).toBe("questions");
      expect(result.current.session.areCategoriesConfirmed).toBe(true);

      act(() => result.current.answer("q1-agree", 4));
      expect(result.current.session.entries).toEqual([
        { questionId: "q1", answerId: "q1-agree" },
      ]);
      expect(result.current.session.checkpointRecord.timeSamples).toEqual([
        { questionId: "q1", seconds: 4 },
      ]);

      act(() => result.current.showCheckpoint({ type: "halfway" }));
      expect(result.current.session.phase).toBe("checkpoints");
      expect(result.current.session.checkpointRecord.cardsShown).toEqual([
        { type: "halfway" },
      ]);

      act(() =>
        result.current.setCheckpointRecord({
          cardsShown: [{ type: "halfway", isRevealed: true }],
          timeSamples: [{ questionId: "q1", seconds: 4 }],
        }),
      );
      expect(result.current.session.phase).toBe("checkpoints");
      expect(result.current.session.checkpointRecord.cardsShown).toEqual([
        { type: "halfway", isRevealed: true },
      ]);

      act(() => result.current.closeCheckpoint());
      expect(result.current.session.phase).toBe("questions");

      act(() => result.current.skip(2));
      expect(result.current.session.entries).toHaveLength(2);
      expect(result.current.session.entries[1]).toEqual({ questionId: "q2" });

      act(() => result.current.back());
      expect(result.current.session.entries).toHaveLength(1);

      act(() => result.current.turnCheckpointsOff());
      expect(result.current.session.areCheckpointsOff).toBe(true);

      act(() => result.current.turnCheckpointsOn());
      expect(result.current.session.areCheckpointsOff).toBe(false);

      act(() => result.current.turnCheckpointsOff());
      expect(result.current.session.areCheckpointsOff).toBe(true);

      act(() => {
        result.current.skip();
        result.current.skip();
        result.current.skip();
        result.current.answer("q5-state");
      });
      expect(result.current.session.entries).toHaveLength(5);
      expect(result.current.session.phase).toBe("demographics");

      act(() => result.current.setDemographics(COMPLETE));
      expect(result.current.session.demographics).toEqual(COMPLETE);

      act(() => result.current.leaveDemographics(true));
      expect(result.current.session.phase).toBe("results-calculation");
      expect(result.current.session.areDemographicsGiven).toBe(true);

      act(() => result.current.setResultState(SurveyResultState.Failed));
      expect(result.current.session.resultState).toBe(SurveyResultState.Failed);

      const failedId = result.current.session.id;

      act(() => result.current.reset());
      expect(result.current.session.id).not.toBe(failedId);
      expect(result.current.session.phase).toBe("category-select");
      expect(result.current.session.entries).toEqual([]);
      expect(result.current.session.areCheckpointsOff).toBe(true);

      act(() => result.current.skipCategories());
      expect(result.current.session.phase).toBe("questions");
      expect(result.current.session.prioritizedCategoryIds).toEqual([]);
    });

    it("applies the actions of the e-mail card once sending is set up", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);
      const email = { address: "jan@example.com", hasConsent: true };

      vi.spyOn(
        SURVEY_SESSION_CONFIG,
        "isEmailSendingSetUp",
        "get",
      ).mockReturnValue(true);

      act(() => {
        result.current.skipCategories();
        result.current.skip();
        result.current.skip();
        result.current.skip();
        result.current.skip();
        result.current.skip();
        result.current.leaveDemographics(false);
      });
      expect(result.current.session.phase).toBe("email-capture");

      act(() => result.current.setEmail(email));
      expect(result.current.session.email).toEqual(email);

      act(() => result.current.back());
      expect(result.current.session.phase).toBe("demographics");
      expect(result.current.session.email).toEqual(email);

      act(() => result.current.leaveDemographics(false));
      expect(result.current.session.phase).toBe("email-capture");
      expect(result.current.session.email).toEqual(email);

      act(() => result.current.leaveEmailCapture(true));
      expect(result.current.session.phase).toBe("results-calculation");
      expect(result.current.session.email).toEqual(email);

      act(() => result.current.setEmail(null));
      expect(result.current.session.email).toBeNull();
    });

    it("leaves the e-mail card out for a taker under 18", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      vi.spyOn(
        SURVEY_SESSION_CONFIG,
        "isEmailSendingSetUp",
        "get",
      ).mockReturnValue(true);

      act(() => {
        result.current.skipCategories();
        result.current.skip();
        result.current.skip();
        result.current.skip();
        result.current.skip();
        result.current.skip();
        result.current.setDemographics({ ...COMPLETE, age: "102" });
        result.current.leaveDemographics(true);
      });

      expect(result.current.session.phase).toBe("results-calculation");
      expect(result.current.session.areDemographicsGiven).toBe(true);
    });

    it("stores every change at once", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      expect(readRecord(survey)).toBeNull();

      act(() => result.current.skipCategories());
      expect(JSON.parse(readRecord(survey) ?? "{}").state.phase).toBe(
        "questions",
      );

      act(() => result.current.answer("q1-agree"));
      expect(JSON.parse(readRecord(survey) ?? "{}").state.entries).toEqual([
        { questionId: "q1", answerId: "q1-agree" },
      ]);
    });
  });

  describe("when a card cannot be written as JSON", () => {
    it("shows the card and goes on in memory, without throwing", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);
      const circular: Record<string, unknown> = { type: "halfway" };

      circular.self = circular;

      act(() => {
        result.current.skipCategories();
        result.current.answer("q1-agree");
      });

      const record = readRecord(survey);

      expect(() =>
        act(() => result.current.showCheckpoint(circular)),
      ).not.toThrow();
      expect(result.current.session.phase).toBe("checkpoints");
      expect(result.current.session.checkpointRecord.cardsShown).toEqual([
        circular,
      ]);
      expect(readRecord(survey)).toBe(record);

      expect(() =>
        act(() => {
          result.current.closeCheckpoint();
          result.current.skip();
        }),
      ).not.toThrow();
      expect(result.current.session.phase).toBe("questions");
      expect(result.current.session.entries).toHaveLength(2);
    });

    it("does the same for a card that holds a bigint", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => {
        result.current.skipCategories();
        result.current.answer("q1-agree");
      });

      expect(() =>
        act(() => result.current.showCheckpoint({ count: 10n })),
      ).not.toThrow();
      expect(result.current.session.phase).toBe("checkpoints");
      expect(JSON.parse(readRecord(survey) ?? "{}").state.phase).toBe(
        "questions",
      );
    });
  });

  describe("when an action is called twice", () => {
    it("applies an action once when it is called twice at a moment it applies once", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => {
        result.current.skipCategories();
        result.current.skipCategories();
        result.current.answer("q1-agree");
        result.current.answer("q1-agree");
      });

      expect(result.current.session.phase).toBe("questions");
      expect(result.current.session.entries).toEqual([
        { questionId: "q1", answerId: "q1-agree" },
      ]);

      act(() => {
        result.current.showCheckpoint("first");
        result.current.showCheckpoint("second");
      });

      expect(result.current.session.checkpointRecord.cardsShown).toEqual([
        "first",
      ]);

      act(() => {
        result.current.closeCheckpoint();
        result.current.closeCheckpoint();
      });

      expect(result.current.session.phase).toBe("questions");
      expect(result.current.session.entries).toHaveLength(1);
    });

    it("applies the second of two actions to what the first one left", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => {
        result.current.skipCategories();
        result.current.answer("q1-agree");
        result.current.showCheckpoint("card");
      });

      expect(result.current.session.phase).toBe("checkpoints");
      expect(result.current.session.entries).toHaveLength(1);
    });
  });

  describe("when the survey of a study is offered after the questions", () => {
    it("applies each action of it to the session", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => {
        getSurveySessionStore(survey).setState(
          createStartedSession(survey, 5),
          true,
        );
      });
      act(() => result.current.offerProbe({ id: "probe" }));
      expect(result.current.session.phase).toBe("probe-offer");

      act(() => result.current.answerProbeOffer(true));
      expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith(
        "study_answered",
        { choice: "joined" },
      );
      expect(result.current.session.phase).toBe("probe");

      act(() => result.current.leaveProbe());
      expect(result.current.session.phase).toBe("demographics");
      expect(result.current.session.probe?.isAccepted).toBe(true);

      act(() => result.current.dropProbe());
      expect(result.current.session.probe).toBeUndefined();
    });
  });

  describe("when the session changes", () => {
    it("keeps the actions the same functions", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);
      const { session, ...actions } = result.current;

      act(() => result.current.skipCategories());

      const { session: nextSession, ...nextActions } = result.current;

      expect(nextSession).not.toBe(session);
      expect(Object.keys(actions)).toHaveLength(26);

      for (const [name, action] of Object.entries(actions)) {
        expect(nextActions[name as keyof typeof actions]).toBe(action);
      }
    });

    it("returns the same object while nothing changes", () => {
      const survey = createQuiz();
      const { result, rerender } = renderSession(survey);
      const api = result.current;

      rerender({ quiz: survey });

      expect(result.current).toBe(api);
    });
  });

  describe("when leave is called", () => {
    it("removes the record of the quiz from storage", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => result.current.skipCategories());
      expect(readRecord(survey)).not.toBeNull();

      act(() => result.current.leave());

      expect(readRecord(survey)).toBeNull();
      expect(localStorage).toHaveLength(0);
    });

    it("leaves the record of another quiz where it is", () => {
      const survey = createQuiz();
      const other = createQuiz();
      const { result } = renderSession(survey);
      const { result: otherResult } = renderSession(other);

      act(() => result.current.skipCategories());
      act(() => otherResult.current.skipCategories());
      act(() => result.current.leave());

      expect(readRecord(survey)).toBeNull();
      expect(readRecord(other)).not.toBeNull();
    });

    it("leaves the session in memory as it is", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => result.current.skipCategories());
      act(() => result.current.answer("q1-agree"));

      const session = result.current.session;

      act(() => result.current.leave());

      expect(result.current.session).toBe(session);
      expect(getSurveySessionStore(survey).getState()).toEqual(session);
    });

    it("writes nothing to storage afterwards", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => result.current.skipCategories());
      act(() => result.current.leave());
      act(() => {
        result.current.skipCategories();
        result.current.answer("unknown");
        result.current.closeCheckpoint();
        result.current.setResultState(SurveyResultState.Calculated);
      });

      expect(readRecord(survey)).toBeNull();
    });

    it("writes again once the session changes", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => result.current.skipCategories());
      act(() => result.current.leave());
      act(() => result.current.answer("q1-agree"));

      expect(readRecord(survey)).not.toBeNull();
    });

    it("does not throw when the browser refuses storage", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
        throw new DOMException("The operation is insecure.", "SecurityError");
      });

      expect(() => act(() => result.current.leave())).not.toThrow();
    });
  });

  describe("when startOver is called", () => {
    it("replaces the session with a new one in the first phase", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => result.current.skipCategories());
      act(() => result.current.answer("q1-agree", 3));
      act(() => result.current.showCheckpoint("card"));

      const oldId = result.current.session.id;

      act(() => result.current.startOver());

      expect(result.current.session).toEqual({
        id: result.current.session.id,
        surveyId: survey.id,
        entries: [],
        prioritizedCategoryIds: [],
        areCategoriesConfirmed: false,
        phase: "category-select",
        areCheckpointsOff: false,
        demographics: {},
        areDemographicsGiven: false,
        checkpointRecord: { cardsShown: [], timeSamples: [] },
        email: null,
        resultState: SurveyResultState.NotSent,
      });
      expect(result.current.session.id).not.toBe(oldId);
    });

    it("turns checkpoints on again, even if they were off", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => result.current.turnCheckpointsOff());
      expect(result.current.session.areCheckpointsOff).toBe(true);

      act(() => result.current.startOver());

      expect(result.current.session.areCheckpointsOff).toBe(false);
    });

    it("works at any moment, also where a reset does not", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);
      const firstId = result.current.session.id;

      act(() => result.current.reset());
      expect(result.current.session.id).toBe(firstId);

      act(() => result.current.startOver());
      expect(result.current.session.id).not.toBe(firstId);
    });

    it("starts a new session after the taker left for the results", () => {
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => result.current.skipCategories());
      act(() => result.current.leave());
      act(() => result.current.startOver());

      expect(result.current.session.phase).toBe("category-select");
      expect(JSON.parse(readRecord(survey) ?? "{}").state.id).toBe(
        result.current.session.id,
      );
    });
  });

  describe("when the quiz has one visible category, or none", () => {
    const createQuizWithout = (categoryIds: string[]): Survey =>
      createSurvey({
        id: crypto.randomUUID(),
        categories: categoryIds.map((id) => createSurveyCategory(id)),
      });

    it.each([
      ["one", ["economy"]],
      ["no", []],
    ])(
      "starts on the first question of a quiz with %s visible category",
      (_count, categoryIds) => {
        const { result } = renderSession(createQuizWithout(categoryIds));

        expect(result.current.session.phase).toBe("questions");
        expect(result.current.session.entries).toEqual([]);
      },
    );

    it("has nothing to pick, confirm or skip", () => {
      const { result } = renderSession(createQuizWithout(["economy"]));
      const { session } = result.current;

      act(() => {
        result.current.setCategories(["economy"]);
        result.current.confirmCategories();
        result.current.skipCategories();
      });

      expect(result.current.session).toBe(session);
    });

    it("comes back to the first question on a reset and on starting over", () => {
      const { result } = renderSession(createQuizWithout(["economy"]));

      act(() => result.current.answer("q1-agree"));
      act(() => result.current.reset());

      expect(result.current.session.phase).toBe("questions");
      expect(result.current.session.entries).toEqual([]);

      act(() => result.current.answer("q1-agree"));
      act(() => result.current.startOver());

      expect(result.current.session.phase).toBe("questions");
      expect(result.current.session.entries).toEqual([]);
    });

    it("leaves category select when the quiz is read again with a single category", () => {
      const survey = createQuiz();
      const { result, rerender } = renderSession(survey);

      act(() => result.current.setCategories(["economy"]));
      expect(result.current.session.phase).toBe("category-select");

      rerender({
        quiz: createSurvey({
          id: survey.id,
          categories: [createSurveyCategory("economy")],
        }),
      });

      expect(result.current.session.phase).toBe("questions");
      expect(result.current.session.prioritizedCategoryIds).toEqual([]);

      act(() => result.current.answer("q1-agree"));

      expect(result.current.session.entries).toEqual([
        { questionId: "q1", answerId: "q1-agree" },
      ]);
    });
  });

  describe("when the quiz is read again in another language", () => {
    it("keeps the session", () => {
      const survey = createQuiz();
      const { result, rerender } = renderSession(survey);

      act(() => result.current.skipCategories());
      act(() => result.current.answer("q1-agree"));

      const session = result.current.session;

      rerender({ quiz: createSurvey({ id: survey.id, name: "Test quiz" }) });

      expect(result.current.session).toEqual(session);
      expect(result.current.session.id).toBe(session.id);
      expect(result.current.session.entries).toEqual([
        { questionId: "q1", answerId: "q1-agree" },
      ]);
    });

    it("applies the actions to the quiz as it is read now", () => {
      const survey = createQuiz();
      const { result, rerender } = renderSession(survey);
      const [first, second, ...rest] = survey.questions;
      const translated = createSurvey({
        id: survey.id,
        questions: [
          first,
          {
            ...second,
            possibleAnswers: [
              ...second.possibleAnswers,
              { id: "q2-gas", text: "From gas", weight: 1, orientationIds: [] },
            ],
          },
          ...rest,
        ],
      });

      act(() => result.current.skipCategories());
      act(() => result.current.answer("q1-agree"));
      act(() => result.current.answer("q2-gas"));
      expect(result.current.session.entries).toHaveLength(1);

      rerender({ quiz: translated });
      act(() => result.current.answer("q2-gas"));

      expect(result.current.session.entries).toEqual([
        { questionId: "q1", answerId: "q1-agree" },
        { questionId: "q2", answerId: "q2-gas" },
      ]);
    });
  });

  describe("when the quiz is read again with other questions", () => {
    const withoutSecond = (survey: Survey): Survey =>
      createSurvey({
        id: survey.id,
        questions: survey.questions.filter(({ id }) => id !== "q2"),
      });

    it("hands out the session as it fits the quiz as read now", () => {
      const survey = createQuiz();
      const { result, rerender } = renderSession(survey);

      act(() => {
        result.current.skipCategories();
        result.current.answer("q1-agree", 3);
        result.current.skip(4);
        result.current.skip(5);
      });

      const { id } = result.current.session;

      rerender({ quiz: withoutSecond(survey) });

      expect(result.current.session.id).toBe(id);
      expect(result.current.session.entries).toEqual([
        { questionId: "q1", answerId: "q1-agree" },
      ]);
      expect(result.current.session.checkpointRecord.timeSamples).toEqual([
        { questionId: "q1", seconds: 3 },
      ]);
      expect(result.current.session.phase).toBe("questions");
    });

    it("goes on from the question that is current in the quiz as read now", () => {
      const survey = createQuiz();
      const { result, rerender } = renderSession(survey);

      act(() => {
        result.current.skipCategories();
        result.current.skip();
        result.current.skip();
        result.current.skip();
      });
      rerender({ quiz: withoutSecond(survey) });
      act(() => result.current.answer("q3-agree"));

      expect(result.current.session.entries).toEqual([
        { questionId: "q1" },
        { questionId: "q3", answerId: "q3-agree" },
      ]);
      expect(JSON.parse(readRecord(survey) ?? "{}").state.entries).toEqual([
        { questionId: "q1" },
        { questionId: "q3", answerId: "q3-agree" },
      ]);
    });

    it("never leaves the questions phase without a question to ask", () => {
      const survey = createQuiz();
      const { result, rerender } = renderSession(survey);

      act(() => {
        result.current.skipCategories();
        result.current.skip();
        result.current.skip();
        result.current.skip();
      });
      rerender({
        quiz: createSurvey({
          id: survey.id,
          questions: survey.questions.slice(0, 2),
        }),
      });

      expect(result.current.session.entries).toHaveLength(2);
      expect(result.current.session.phase).toBe("demographics");
    });

    it("writes nothing until the session changes", () => {
      const survey = createQuiz();
      const { result, rerender } = renderSession(survey);

      act(() => {
        result.current.skipCategories();
        result.current.skip();
        result.current.skip();
        result.current.skip();
      });

      const record = readRecord(survey);

      rerender({ quiz: withoutSecond(survey) });

      expect(readRecord(survey)).toBe(record);
    });
  });

  describe("when the demographics are remembered", () => {
    const skipAll = (survey: Survey) => {
      const view = renderSession(survey);

      act(() => {
        view.result.current.skipCategories();
        for (const _ of survey.questions) view.result.current.skip();
        view.result.current.fillDemographics();
      });

      return view;
    };

    it("asks once, and fills them in at the next quiz", () => {
      const { result } = skipAll(createQuiz());
      expect(result.current.session.phase).toBe("demographics");

      act(() => {
        result.current.setDemographics(COMPLETE);
        result.current.leaveDemographics(true);
      });

      const next = skipAll(createQuiz()).result.current.session;
      expect(next.phase).toBe("results-calculation");
      expect(next.areDemographicsGiven).toBe(true);
      expect(next.demographics).toEqual(COMPLETE);
    });

    it("stops after the last question, for what may stand before them", () => {
      rememberDemographics(COMPLETE);
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => {
        result.current.skipCategories();
        for (const _ of survey.questions) result.current.skip();
      });
      expect(result.current.session.phase).toBe("demographics");

      act(() => {
        result.current.offerProbe({ id: "probe" });
        result.current.fillDemographics();
      });
      expect(result.current.session.phase).toBe("probe-offer");
    });

    it.each([
      ["passed", false],
      ["taken to its end", true],
    ])("fills them in once the survey of a study is %s", (_name, isTaken) => {
      rememberDemographics(COMPLETE);
      const survey = createQuiz();
      const { result } = renderSession(survey);

      act(() => {
        result.current.skipCategories();
        for (const _ of survey.questions) result.current.skip();
        result.current.offerProbe({ id: "probe" });
        result.current.answerProbeOffer(isTaken);
        result.current.leaveProbe();
      });

      expect(result.current.session).toMatchObject({
        phase: "results-calculation",
        areDemographicsGiven: true,
        demographics: COMPLETE,
      });
    });

    it("keeps them when they are refused in a phase that did not ask", () => {
      rememberDemographics(COMPLETE);
      const { result } = renderSession(createQuiz());
      const { phase } = result.current.session;

      act(() => result.current.answerDemographicsCheck(false));

      expect(result.current.session.phase).toBe(phase);
      expect(readRememberedDemographics()).toEqual(COMPLETE);
    });

    it("asks again at the next quiz after a skip", () => {
      const { result } = skipAll(createQuiz());

      act(() => {
        result.current.setDemographics(COMPLETE);
        result.current.leaveDemographics(false);
      });

      expect(readRememberedDemographics()).toBeUndefined();
      expect(skipAll(createQuiz()).result.current.session.phase).toBe(
        "demographics",
      );
    });
  });

  describe("given a local run", () => {
    const renderLocal = (survey: Survey) => {
      const store = createLocalSessionStore(survey);
      const view = renderHook(() => useSurveySession(survey), {
        wrapper: ({ children }: { children: ReactNode }) =>
          createElement(LocalSessionContext, { value: store }, children),
      });

      return { ...view, store };
    };

    it("uses the store it is given instead of the store of the quiz", () => {
      const survey = createQuiz();
      const { result, store } = renderLocal(survey);

      act(() => result.current.skipCategories());

      expect(result.current.session).toEqual(store.getState());
      expect(result.current.session.phase).toBe("questions");
      expect(getSurveySessionStore(survey).getState().phase).toBe(
        "category-select",
      );
    });

    it("writes nothing to the storage of the tab", () => {
      const survey = createQuiz();
      const { result } = renderLocal(survey);

      act(() => result.current.skipCategories());
      act(() => result.current.answer("q1-agree"));

      expect(localStorage.length).toBe(0);
    });

    it("does not touch the storage of the tab when it leaves", () => {
      const survey = createQuiz();
      const { result } = renderLocal(survey);
      const removeItem = vi.spyOn(Storage.prototype, "removeItem");

      act(() => result.current.leave());

      expect(removeItem).not.toHaveBeenCalled();
    });

    it("neither uses the remembered demographics nor remembers its own", () => {
      const own: DemographicsValues = { ...COMPLETE, age: "106" };
      rememberDemographics(COMPLETE);
      const survey = createQuiz();
      const { result } = renderLocal(survey);

      act(() => {
        result.current.skipCategories();
        for (const _ of survey.questions) result.current.skip();
        result.current.fillDemographics();
      });
      expect(result.current.session.phase).toBe("demographics");

      act(() => {
        result.current.setDemographics(own);
        result.current.leaveDemographics(true);
      });
      expect(readRememberedDemographics()).toEqual(COMPLETE);
    });

    it("tells analytics nothing", () => {
      const { result } = renderLocal(createQuiz());

      act(() => {
        result.current.turnCheckpointsOff();
        result.current.answerProbeOffer(false);
        result.current.reset();
      });

      expect(sendPosthogEvent).not.toHaveBeenCalled();
    });

    it("starts over in the same store", () => {
      const survey = createQuiz();
      const { result, store } = renderLocal(survey);

      act(() => result.current.skipCategories());
      act(() => result.current.startOver());

      expect(store.getState().phase).toBe("category-select");
      expect(result.current.session.phase).toBe("category-select");
    });
  });
});
