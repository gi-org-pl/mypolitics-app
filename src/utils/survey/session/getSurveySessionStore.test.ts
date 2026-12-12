import { afterEach, describe, expect, it, vi } from "vitest";

import {
  SURVEY_SESSION_MAX_AGE_MS,
  SURVEY_SESSION_VERSION,
} from "@/constants/survey";
import {
  type Survey,
  SurveyResultState,
  type SurveySession,
} from "@/types/survey";
import { skipSessionCategories } from "@/utils/survey/categories/skipSessionCategories";
import { getHandedOverAnswerKey } from "@/utils/survey/hand-over/getHandedOverAnswerKey";
import { answerQuestion } from "@/utils/survey/questions/answerQuestion";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { getSessionStorageKey } from "./getSessionStorageKey";
import { getSurveyFingerprint } from "./getSurveyFingerprint";
import { getSurveyRecordKey } from "./getSurveyRecordKey";
import { getSurveySessionStore } from "./getSurveySessionStore";

// The stores live as long as the module does, so every test takes a quiz of
// its own.
const createQuiz = (): Survey => createSurvey({ id: crypto.randomUUID() });

const readRecord = (survey: Survey): unknown =>
  JSON.parse(localStorage.getItem(getSurveyRecordKey(survey)) ?? "null");

const writeRecord = (
  survey: Survey,
  session: SurveySession,
  stamp: { savedAt?: number; fingerprint?: string } = {},
  storage: Storage = localStorage,
  key: string = getSurveyRecordKey(survey),
): void => {
  const { email, resultState, ...state } = session;

  storage.setItem(
    key,
    JSON.stringify({
      state,
      version: SURVEY_SESSION_VERSION,
      savedAt: stamp.savedAt ?? Date.now(),
      fingerprint: stamp.fingerprint ?? getSurveyFingerprint(survey),
    }),
  );
};

const refuse = () => {
  throw new DOMException("The operation is insecure.", "SecurityError");
};

describe("getSurveySessionStore()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    sessionStorage.clear();
    localStorage.clear();
  });

  describe("when a quiz is asked for its store", () => {
    it("holds a new session in the first phase when nothing is stored", () => {
      const survey = createQuiz();
      const session = getSurveySessionStore(survey).getState();

      expect(session.surveyId).toBe(survey.id);
      expect(session.phase).toBe("category-select");
      expect(session.entries).toEqual([]);
    });

    it("returns the same store for the same quiz identifier", () => {
      const survey = createQuiz();
      const store = getSurveySessionStore(survey);

      expect(getSurveySessionStore(survey)).toBe(store);
      expect(
        getSurveySessionStore(createSurvey({ id: survey.id, name: "Quiz" })),
      ).toBe(store);
    });

    it("holds the session and nothing else", () => {
      const session = getSurveySessionStore(createQuiz()).getState();

      expect(Object.keys(session).sort()).toEqual(
        [
          "areCheckpointsOff",
          "areDemographicsGiven",
          "areCategoriesConfirmed",
          "checkpointRecord",
          "demographics",
          "email",
          "entries",
          "id",
          "phase",
          "resultState",
          "surveyId",
          "prioritizedCategoryIds",
        ].sort(),
      );
    });
  });

  describe("when the session changes", () => {
    it("writes nothing before the first change", () => {
      const survey = createQuiz();

      getSurveySessionStore(survey);

      expect(readRecord(survey)).toBeNull();
      expect(localStorage).toHaveLength(0);
    });

    it("writes every change to the storage of the browser under the key of the quiz, with the time and the fingerprint of the quiz", () => {
      const survey = createQuiz();
      const store = getSurveySessionStore(survey);
      const started = skipSessionCategories(survey, store.getState());
      const answered = answerQuestion(survey, started, "q1-agree", 4);
      const { email, resultState, ...storedState } = answered;

      store.setState(started, true);

      expect(readRecord(survey)).toMatchObject({
        state: { id: started.id, phase: "questions", entries: [] },
        version: 1,
      });

      store.setState(answered, true);

      expect(readRecord(survey)).toEqual({
        state: storedState,
        version: 1,
        savedAt: expect.any(Number),
        fingerprint: getSurveyFingerprint(survey),
      });
      expect(localStorage.key(0)).toBe(
        `mypolitics:survey-session:${survey.id}`,
      );
      expect(localStorage).toHaveLength(1);
    });

    it("writes neither the e-mail nor the result state", () => {
      const survey = createQuiz();
      const store = getSurveySessionStore(survey);

      store.setState(
        {
          ...createStartedSession(survey, 5),
          phase: "results-calculation",
          email: { address: "jan@example.com", hasConsent: true },
          resultState: SurveyResultState.Failed,
        },
        true,
      );

      const text = localStorage.getItem(getSessionStorageKey(survey.id));
      const { state } = readRecord(survey) as { state: object };

      expect(store.getState().email?.address).toBe("jan@example.com");
      expect(Object.keys(state).sort()).toEqual(
        [
          "areCheckpointsOff",
          "areDemographicsGiven",
          "areCategoriesConfirmed",
          "checkpointRecord",
          "demographics",
          "entries",
          "id",
          "phase",
          "surveyId",
          "prioritizedCategoryIds",
        ].sort(),
      );
      expect(text).not.toContain("jan@example.com");
      expect(text).not.toContain("hasConsent");
      expect(text).not.toContain(SurveyResultState.Failed);
    });

    it("renews the time of the record with every change", () => {
      vi.useFakeTimers();

      const survey = createQuiz();
      const store = getSurveySessionStore(survey);

      vi.setSystemTime(1_000_000);
      store.setState(createStartedSession(survey, 1), true);
      vi.setSystemTime(2_000_000);
      store.setState(createStartedSession(survey, 2), true);

      expect(readRecord(survey)).toMatchObject({ savedAt: 2_000_000 });

      vi.useRealTimers();
    });

    it("never writes to the storage of the tab, nor to a cookie", () => {
      const survey = createQuiz();
      const store = getSurveySessionStore(survey);

      store.setState(createStartedSession(survey, 2), true);

      expect(sessionStorage).toHaveLength(0);
      expect(document.cookie).toBe("");
    });
  });

  describe("when a session is stored for the quiz", () => {
    it("restores the stored session when it is created", () => {
      const survey = createQuiz();
      const stored = answerQuestion(
        survey,
        createStartedSession(survey, 1),
        "q2-coal",
        6,
      );

      writeRecord(survey, stored);

      expect(getSurveySessionStore(survey).getState()).toEqual(stored);
    });

    it("restores it with no e-mail and result state not-sent", () => {
      const survey = createQuiz();

      writeRecord(survey, {
        ...createStartedSession(survey, 5),
        phase: "results-calculation",
      });

      const session = getSurveySessionStore(survey).getState();

      expect(session.phase).toBe("results-calculation");
      expect(session.email).toBeNull();
      expect(session.resultState).toBe(SurveyResultState.NotSent);
    });

    it("starts a new session when the record is not JSON", () => {
      const survey = createQuiz();

      localStorage.setItem(getSessionStorageKey(survey.id), "{broken");

      const session = getSurveySessionStore(survey).getState();

      expect(session.phase).toBe("category-select");
      expect(session.entries).toEqual([]);
    });

    it("starts a new session when the record is for another quiz", () => {
      const survey = createQuiz();
      const other = createQuiz();
      const stored = createStartedSession(other, 2);

      writeRecord(survey, stored);

      expect(getSurveySessionStore(survey).getState().id).not.toBe(stored.id);
    });

    it("hands out the restored session as the one it started with", () => {
      const survey = createQuiz();

      writeRecord(survey, createStartedSession(survey, 1));

      const store = getSurveySessionStore(survey);

      expect(store.restoredSession).toBe(store.getState());

      store.setState(createStartedSession(survey, 2), true);

      expect(store.restoredSession).not.toBe(store.getState());
    });

    it("names no restored session for a session created on this page", () => {
      const fresh = createQuiz();
      const broken = createQuiz();
      const foreign = createQuiz();

      localStorage.setItem(getSessionStorageKey(broken.id), '{"state":null}');
      writeRecord(foreign, createStartedSession(createQuiz(), 2));

      expect(getSurveySessionStore(fresh).restoredSession).toBeUndefined();
      expect(getSurveySessionStore(broken).restoredSession).toBeUndefined();
      expect(getSurveySessionStore(foreign).restoredSession).toBeUndefined();
    });

    it("restores once: a record written later does not reach the store", () => {
      const survey = createQuiz();
      const store = getSurveySessionStore(survey);
      const session = store.getState();

      writeRecord(survey, createStartedSession(survey, 3));

      expect(getSurveySessionStore(survey).getState()).toBe(session);
    });
  });

  describe("when the record no longer fits the quiz", () => {
    const resumes = (survey: Survey) =>
      getSurveySessionStore(survey).restoredSession !== undefined;

    it("resumes a record made for this very quiz", () => {
      const survey = createQuiz();

      writeRecord(survey, createStartedSession(survey, 2));

      expect(resumes(survey)).toBe(true);
    });

    it("resets when the set of questions changed, and removes the record", () => {
      const survey = createQuiz();
      const changed = createSurvey({
        id: survey.id,
        questions: survey.questions.slice(1),
      });

      writeRecord(survey, createStartedSession(survey, 2));

      const store = getSurveySessionStore(changed);

      expect(store.restoredSession).toBeUndefined();
      expect(store.getState().entries).toEqual([]);
      expect(store.getState().phase).toBe("category-select");
      expect(readRecord(survey)).toBeNull();
    });

    it("resets when an answer of a question changed", () => {
      const survey = createQuiz();
      const [first, ...rest] = survey.questions;
      const [answer, ...answers] = first.possibleAnswers;
      const changed = createSurvey({
        id: survey.id,
        questions: [
          {
            ...first,
            possibleAnswers: [{ ...answer, id: "another" }, ...answers],
          },
          ...rest,
        ],
      });

      writeRecord(survey, createStartedSession(survey, 2));

      expect(resumes(changed)).toBe(false);
    });

    it("resets when the axes changed", () => {
      const survey = createQuiz();
      const withAxis = createSurvey({
        id: survey.id,
        axes: [
          {
            id: "axis",
            type: "axis",
            positiveOrientationIds: ["a"],
            negativeOrientationIds: ["b"],
            isMain: true,
          },
        ],
      });

      writeRecord(survey, createStartedSession(survey, 2));

      expect(resumes(withAxis)).toBe(false);
    });

    it("resumes the same quiz read in another language", () => {
      const survey = createQuiz();
      const translated = createSurvey({
        id: survey.id,
        name: "Test quiz",
        questions: survey.questions.map((question) => ({
          ...question,
          text: "Translated",
        })),
      });

      writeRecord(survey, createStartedSession(survey, 2));

      expect(resumes(translated)).toBe(true);
    });

    it("resets for an old record without a fingerprint, and removes it", () => {
      const survey = createQuiz();
      const { email, resultState, ...state } = createStartedSession(survey, 2);

      localStorage.setItem(
        getSessionStorageKey(survey.id),
        JSON.stringify({ state, version: SURVEY_SESSION_VERSION }),
      );

      expect(resumes(survey)).toBe(false);
      expect(readRecord(survey)).toBeNull();
    });

    it("resets for a record that is not JSON, and removes it", () => {
      const survey = createQuiz();

      localStorage.setItem(getSessionStorageKey(survey.id), "{broken");

      expect(resumes(survey)).toBe(false);
      expect(readRecord(survey)).toBeNull();
    });

    it("resets for JSON that is not a record, and removes it", () => {
      const survey = createQuiz();

      localStorage.setItem(
        getSessionStorageKey(survey.id),
        JSON.stringify({
          state: { entries: "no" },
          savedAt: 1,
          fingerprint: "x",
        }),
      );

      expect(resumes(survey)).toBe(false);
      expect(readRecord(survey)).toBeNull();
    });

    it("resets for a record last changed more than 30 days ago, and removes it", () => {
      const survey = createQuiz();

      writeRecord(survey, createStartedSession(survey, 2), {
        savedAt: Date.now() - SURVEY_SESSION_MAX_AGE_MS - 60_000,
      });

      expect(resumes(survey)).toBe(false);
      expect(readRecord(survey)).toBeNull();
    });

    it("resumes a record last changed a little short of 30 days ago", () => {
      const survey = createQuiz();

      writeRecord(survey, createStartedSession(survey, 2), {
        savedAt: Date.now() - SURVEY_SESSION_MAX_AGE_MS + 60_000,
      });

      expect(resumes(survey)).toBe(true);
    });
  });

  describe("when an earlier version of the app kept the record in the storage of the tab", () => {
    it("moves it to the storage of the browser and resumes from it", () => {
      const survey = createQuiz();
      const stored = createStartedSession(survey, 2);
      const { email, resultState, ...state } = stored;

      sessionStorage.setItem(
        getSessionStorageKey(survey.id),
        JSON.stringify({ state, version: SURVEY_SESSION_VERSION }),
      );

      const store = getSurveySessionStore(survey);

      expect(store.getState()).toEqual(stored);
      expect(store.restoredSession).toBe(store.getState());
      expect(
        sessionStorage.getItem(getSessionStorageKey(survey.id)),
      ).toBeNull();
      expect(readRecord(survey)).toMatchObject({
        state: { id: stored.id },
        fingerprint: getSurveyFingerprint(survey),
      });
    });

    it("resets a migrated record that names a question the quiz no longer has", () => {
      const survey = createQuiz();
      const changed = createSurvey({
        id: survey.id,
        questions: survey.questions.slice(1),
      });
      const { email, resultState, ...state } = createStartedSession(survey, 2);

      sessionStorage.setItem(
        getSessionStorageKey(survey.id),
        JSON.stringify({ state, version: SURVEY_SESSION_VERSION }),
      );

      const store = getSurveySessionStore(changed);

      expect(store.restoredSession).toBeUndefined();
      expect(store.getState().entries).toEqual([]);
      expect(
        sessionStorage.getItem(getSessionStorageKey(survey.id)),
      ).toBeNull();
      expect(readRecord(survey)).toBeNull();
    });

    it("resets a migrated record that names an answer the question no longer has", () => {
      const survey = createQuiz();
      const [first, ...rest] = survey.questions;
      const changed = createSurvey({
        id: survey.id,
        questions: [
          {
            ...first,
            possibleAnswers: first.possibleAnswers.filter(
              ({ id }) => id !== "q1-strongly-agree",
            ),
          },
          ...rest,
        ],
      });
      const { email, resultState, ...state } = createStartedSession(survey, 1);

      sessionStorage.setItem(
        getSessionStorageKey(survey.id),
        JSON.stringify({
          state: {
            ...state,
            entries: [{ questionId: "q1", answerId: "q1-strongly-agree" }],
          },
          version: SURVEY_SESSION_VERSION,
        }),
      );

      expect(getSurveySessionStore(changed).restoredSession).toBeUndefined();
      expect(readRecord(survey)).toBeNull();
    });

    it("resets a migrated record whose answer belongs to another question", () => {
      const survey = createQuiz();
      const { email, resultState, ...state } = createStartedSession(survey, 1);

      sessionStorage.setItem(
        getSessionStorageKey(survey.id),
        JSON.stringify({
          state: {
            ...state,
            entries: [{ questionId: "q1", answerId: "q2-coal" }],
          },
          version: SURVEY_SESSION_VERSION,
        }),
      );

      expect(getSurveySessionStore(survey).restoredSession).toBeUndefined();
    });

    it("prefers the record of the browser", () => {
      const survey = createQuiz();
      const kept = createStartedSession(survey, 3);

      writeRecord(survey, kept);
      writeRecord(survey, createStartedSession(survey, 1), {}, sessionStorage);

      expect(getSurveySessionStore(survey).getState().id).toBe(kept.id);
    });

    it("drops a record of the tab that cannot be read", () => {
      const survey = createQuiz();

      sessionStorage.setItem(getSessionStorageKey(survey.id), "{broken");

      expect(getSurveySessionStore(survey).restoredSession).toBeUndefined();
      expect(
        sessionStorage.getItem(getSessionStorageKey(survey.id)),
      ).toBeNull();
    });
  });

  describe("when two quizzes are taken in one tab", () => {
    it("keeps two quizzes in two records", () => {
      const first = createQuiz();
      const second = createQuiz();
      const firstStore = getSurveySessionStore(first);
      const secondStore = getSurveySessionStore(second);

      firstStore.setState(createStartedSession(first, 1), true);
      secondStore.setState(createStartedSession(second, 3), true);

      expect(firstStore).not.toBe(secondStore);
      expect(localStorage).toHaveLength(2);
      expect(readRecord(first)).toMatchObject({
        state: { surveyId: first.id, id: firstStore.getState().id },
      });
      expect(readRecord(second)).toMatchObject({
        state: { surveyId: second.id, id: secondStore.getState().id },
      });
      expect(firstStore.getState().entries).toHaveLength(1);
      expect(secondStore.getState().entries).toHaveLength(3);
    });
  });

  describe("when storage fails", () => {
    it("works in memory when storage throws on read, and when it throws on write", () => {
      const survey = createQuiz();

      writeRecord(survey, createStartedSession(survey, 2));
      vi.spyOn(Storage.prototype, "getItem").mockImplementation(refuse);
      vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
        throw new DOMException("The quota is exceeded.", "QuotaExceededError");
      });

      const store = getSurveySessionStore(survey);
      const session = createStartedSession(survey, 4);

      expect(store.getState().entries).toEqual([]);
      expect(store.getState().phase).toBe("category-select");
      expect(() => store.setState(session, true)).not.toThrow();
      expect(store.getState()).toBe(session);
    });

    it("goes on in memory when a change cannot be written as JSON", () => {
      const survey = createQuiz();
      const store = getSurveySessionStore(survey);
      const stored = createStartedSession(survey, 1);
      const circular: Record<string, unknown> = { type: "halfway" };

      circular.self = circular;

      const withCircularCard: SurveySession = {
        ...stored,
        phase: "checkpoints",
        checkpointRecord: { cardsShown: [circular], timeSamples: [] },
      };
      const withBigInt: SurveySession = {
        ...stored,
        phase: "checkpoints",
        checkpointRecord: { cardsShown: [{ count: 10n }], timeSamples: [] },
      };

      store.setState(stored, true);

      expect(() => store.setState(withCircularCard, true)).not.toThrow();
      expect(store.getState()).toBe(withCircularCard);
      expect(() => store.setState(withBigInt, true)).not.toThrow();
      expect(store.getState()).toBe(withBigInt);
      expect(readRecord(survey)).toMatchObject({
        state: { id: stored.id, phase: "questions" },
      });
    });

    it("goes on in memory when the storage fills up mid-session", () => {
      const survey = createQuiz();
      const store = getSurveySessionStore(survey);
      const stored = createStartedSession(survey, 1);
      const unstored = createStartedSession(survey, 2);

      store.setState(stored, true);
      vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
        throw new DOMException("The quota is exceeded.", "QuotaExceededError");
      });

      expect(() => store.setState(unstored, true)).not.toThrow();
      expect(store.getState()).toBe(unstored);
      expect(readRecord(survey)).toMatchObject({ state: { id: stored.id } });
    });

    it("tells its listeners about a change that could not be written", () => {
      const survey = createQuiz();
      const store = getSurveySessionStore(survey);
      const listener = vi.fn();

      vi.spyOn(Storage.prototype, "setItem").mockImplementation(refuse);
      store.subscribe(listener);
      store.setState(createStartedSession(survey, 1), true);

      expect(listener).toHaveBeenCalledTimes(1);
    });

    it("works in memory when the browser refuses the storage itself", () => {
      const warn = vi.spyOn(console, "warn");
      const survey = createQuiz();

      vi.spyOn(globalThis, "localStorage", "get").mockImplementation(refuse);

      const store = getSurveySessionStore(survey);
      const session = createStartedSession(survey, 3);

      expect(store.getState().phase).toBe("category-select");
      expect(() => store.setState(session, true)).not.toThrow();
      expect(store.getState()).toBe(session);
      expect(warn).not.toHaveBeenCalled();
    });

    it("works in memory where there is no storage at all", () => {
      const survey = createQuiz();

      vi.stubGlobal("localStorage", undefined);

      const store = getSurveySessionStore(survey);

      store.setState(createStartedSession(survey, 3), true);

      expect(store.getState().entries).toHaveLength(3);
    });
  });
});

describe("getSurveySessionStore() with an answer handed over", () => {
  afterEach(() => {
    sessionStorage.clear();
  });

  const createProjectQuiz = (): Survey =>
    createSurvey({ id: crypto.randomUUID(), projectId: crypto.randomUUID() });

  const handOver = (survey: Survey, answerId: string) =>
    sessionStorage.setItem(
      getHandedOverAnswerKey(survey.projectId ?? ""),
      answerId,
    );

  describe("when the store is made", () => {
    it("starts at the second question with the answer saved and stored", () => {
      const survey = createProjectQuiz();

      handOver(survey, "q1-strongly-agree");

      const session = getSurveySessionStore(survey).getState();

      expect(session.phase).toBe("questions");
      expect(session.entries).toEqual([
        { questionId: "q1", answerId: "q1-strongly-agree" },
      ]);
      expect(readRecord(survey)).toMatchObject({
        state: { entries: session.entries },
      });
    });
  });

  describe("when the store was made earlier on the page", () => {
    it("takes the answer into the session it holds", () => {
      const survey = createProjectQuiz();
      const store = getSurveySessionStore(survey);

      handOver(survey, "q1-disagree");

      expect(getSurveySessionStore(survey)).toBe(store);
      expect(store.getState().entries).toEqual([
        { questionId: "q1", answerId: "q1-disagree" },
      ]);
    });
  });

  describe("given a quiz of a project, read as the project's latest survey", () => {
    const createProjectSurvey = (projectId = crypto.randomUUID()): Survey =>
      createSurvey({ id: crypto.randomUUID(), projectId });

    it("writes the record under the key of the project, which the slug names, and not of the survey", () => {
      const survey = createProjectSurvey();
      const store = getSurveySessionStore(survey);

      store.setState(createStartedSession(survey, 3), true);

      expect(localStorage.key(0)).toBe(
        `mypolitics:survey-session:${survey.projectId}`,
      );
      expect(localStorage.getItem(getSessionStorageKey(survey.id))).toBeNull();
      expect(readRecord(survey)).toMatchObject({
        state: { surveyId: survey.id },
      });
    });

    it("continues from the record under the key of the project", () => {
      const survey = createProjectSurvey();
      const session = createStartedSession(survey, 3);

      writeRecord(survey, session);

      expect(getSurveySessionStore(survey).getState()).toMatchObject({
        id: session.id,
        entries: session.entries,
      });
    });

    it("moves a record kept under the key of the survey and continues from it", () => {
      const survey = createProjectSurvey();
      const session = createStartedSession(survey, 3);
      const surveyKey = getSessionStorageKey(survey.id);

      writeRecord(survey, session, {}, localStorage, surveyKey);

      expect(getSurveySessionStore(survey).getState()).toMatchObject({
        id: session.id,
        entries: session.entries,
      });
      expect(localStorage.getItem(surveyKey)).toBeNull();
      expect(readRecord(survey)).toMatchObject({ state: { id: session.id } });
    });

    it("moves a record of the tab kept under the key of the survey", () => {
      const survey = createProjectSurvey();
      const session = createStartedSession(survey, 3);
      const surveyKey = getSessionStorageKey(survey.id);
      const { email, resultState, ...state } = session;

      sessionStorage.setItem(
        surveyKey,
        JSON.stringify({ state, version: SURVEY_SESSION_VERSION }),
      );

      expect(getSurveySessionStore(survey).getState().id).toBe(session.id);
      expect(sessionStorage.getItem(surveyKey)).toBeNull();
      expect(readRecord(survey)).toMatchObject({ state: { id: session.id } });
    });

    it("starts over, and removes the record, when the project names another survey now", () => {
      const projectId = crypto.randomUUID();
      const older = createProjectSurvey(projectId);
      const newer = createProjectSurvey(projectId);
      const session = createStartedSession(older, 3);

      writeRecord(older, session, { fingerprint: getSurveyFingerprint(newer) });

      const restored = getSurveySessionStore(newer).getState();

      expect(restored.id).not.toBe(session.id);
      expect(restored.entries).toEqual([]);
      expect(readRecord(newer)).toBeNull();
    });
  });
});
