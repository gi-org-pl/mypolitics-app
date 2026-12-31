import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { useSurveySession } from "@/utils/survey/session/useSurveySession";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { GO_BACK_LABEL } from "../SurveyQuestionnaireSession.constants";
import { getProbeFrame } from "./getProbeFrame";

const getFrame = (done: number) => {
  // The stores live as long as the module does: a survey of its own.
  const survey = createProbeSurvey({ id: crypto.randomUUID() });

  getSurveySessionStore(survey).setState(
    createStartedSession(survey, done),
    true,
  );

  const { result } = renderHook(() => useSurveySession(survey));

  return getProbeFrame({ survey, session: result.current });
};

describe("getProbeFrame()", () => {
  describe("given the first question", () => {
    it("starts a bar of its own, and back is not named after a question", () => {
      expect(getFrame(0)).toEqual({
        progress: { done: 0, all: 3 },
        canStepBack: true,
        canReset: false,
        previousLabel: GO_BACK_LABEL,
      });
    });
  });

  describe("given a later question", () => {
    it("counts its own questions, with reset still off", () => {
      expect(getFrame(2)).toEqual({
        progress: { done: 2, all: 3 },
        canStepBack: true,
        canReset: false,
        previousLabel: undefined,
      });
    });
  });
});
