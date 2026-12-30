import { afterEach, describe, expect, it, vi } from "vitest";

import { SURVEY_SESSION_MAX_AGE_MS } from "@/constants/survey";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { isProgressSaved } from "./isProgressSaved";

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

describe("isProgressSaved()", () => {
  afterEach(() => {
    vi.useRealTimers();
    localStorage.clear();
  });

  it("is false without a storage", () => {
    const { survey, session } = createStoredQuiz();

    expect(isProgressSaved(survey, session, undefined)).toBe(false);
  });

  it("is true when the record holds the answers", () => {
    const { survey, session } = createStoredQuiz();

    expect(isProgressSaved(survey, session, getSafeLocalStorage())).toBe(
      true,
    );
  });

  it("is false when there is no record", () => {
    const { survey, session } = createStoredQuiz();

    localStorage.clear();

    expect(isProgressSaved(survey, session, getSafeLocalStorage())).toBe(
      false,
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
  ])("is false when the record is without %s", (_, change) => {
    const { survey, session } = createStoredQuiz();

    expect(
      isProgressSaved(survey, { ...session, ...change }, getSafeLocalStorage()),
    ).toBe(false);
  });

  it("is false once the record is too old to be continued", () => {
    const { survey, session } = createStoredQuiz();

    vi.useFakeTimers({ now: Date.now() + SURVEY_SESSION_MAX_AGE_MS + 1000 });

    expect(isProgressSaved(survey, session, getSafeLocalStorage())).toBe(
      false,
    );
  });
});
