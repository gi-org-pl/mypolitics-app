import { afterEach, describe, expect, it, vi } from "vitest";

import { SURVEY_SESSION_MAX_AGE_MS } from "@/constants/survey";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { createSession } from "@/utils/survey/session/createSession";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { getSavedStatus } from "./getSavedStatus";

// A quiz whose session with two answers was written by the real store.
const createStoredQuiz = () => {
  const survey = createSurvey({ id: crypto.randomUUID() });
  const session = {
    ...createStartedSession(survey, 1),
    entries: [{ questionId: "q1", answerId: "q1-agree" }, { questionId: "q2" }],
  };

  getSurveySessionStore(survey).setState(session, true);

  return { survey, session };
};

describe("getSavedStatus()", () => {
  afterEach(() => {
    vi.useRealTimers();
    localStorage.clear();
  });

  it("is waiting while there is no answer", () => {
    const survey = createSurvey();

    expect(
      getSavedStatus(survey, createSession(survey), getSafeLocalStorage()),
    ).toBe("waiting");
  });

  it("is failed without a storage, before the first answer too", () => {
    const survey = createSurvey();

    expect(getSavedStatus(survey, createSession(survey), undefined)).toBe(
      "failed",
    );
  });

  it("is saved when the record holds the answers", () => {
    const { survey, session } = createStoredQuiz();

    expect(getSavedStatus(survey, session, getSafeLocalStorage())).toBe(
      "saved",
    );
  });

  it("is failed when there is no record", () => {
    const { survey, session } = createStoredQuiz();

    localStorage.clear();

    expect(getSavedStatus(survey, session, getSafeLocalStorage())).toBe(
      "failed",
    );
  });

  it.each([
    [
      "a later answer",
      {
        entries: [
          { questionId: "q1", answerId: "q1-agree" },
          { questionId: "q2" },
          { questionId: "q3" },
        ],
      },
    ],
    [
      "another answer to a question",
      { entries: [{ questionId: "q1", answerId: "q1-disagree" }] },
    ],
    ["the answers of another attempt", { id: "another" }],
  ])("is failed when the record is without %s", (_, change) => {
    const { survey, session } = createStoredQuiz();

    expect(
      getSavedStatus(survey, { ...session, ...change }, getSafeLocalStorage()),
    ).toBe("failed");
  });

  it("is failed once the record is too old to be continued", () => {
    const { survey, session } = createStoredQuiz();

    vi.useFakeTimers({ now: Date.now() + SURVEY_SESSION_MAX_AGE_MS + 1000 });

    expect(getSavedStatus(survey, session, getSafeLocalStorage())).toBe(
      "failed",
    );
  });
});
