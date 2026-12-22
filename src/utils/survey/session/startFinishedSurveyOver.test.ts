import { afterEach, describe, expect, it } from "vitest";

import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { getSurveyRecordKey } from "./getSurveyRecordKey";
import { getSurveySessionStore } from "./getSurveySessionStore";
import { startFinishedSurveyOver } from "./startFinishedSurveyOver";

// The stores live as long as the module does, so every test takes a quiz of
// its own.
const createQuiz = () => createSurvey({ id: crypto.randomUUID() });

describe("startFinishedSurveyOver()", () => {
  afterEach(() => localStorage.clear());

  it("puts a new session in place of a finished one and removes its record", () => {
    const survey = createQuiz();
    const store = getSurveySessionStore(survey);
    const session = createStartedSession(survey, survey.questions.length);

    store.setState({ ...session, phase: "short-results" }, true);
    startFinishedSurveyOver(survey);

    expect(store.getState().id).not.toBe(session.id);
    expect(store.getState().entries).toEqual([]);
    expect(localStorage.getItem(getSurveyRecordKey(survey))).toBeNull();
  });

  it("leaves a session on its way, and its record, as they are", () => {
    const survey = createQuiz();
    const store = getSurveySessionStore(survey);
    const session = createStartedSession(survey, 2);

    store.setState(session, true);
    startFinishedSurveyOver(survey);

    expect(store.getState()).toBe(session);
    expect(localStorage.getItem(getSurveyRecordKey(survey))).not.toBeNull();
  });
});
