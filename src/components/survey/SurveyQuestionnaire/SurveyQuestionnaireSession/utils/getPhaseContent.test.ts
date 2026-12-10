import { describe, expect, it } from "vitest";

import type { SurveyPhase } from "@/types/survey";

import {
  LOCAL_RUN_UNDRAWN_PHASES,
  SURVEY_PHASE_CONTENT,
} from "../SurveyQuestionnaireSession.constants";
import { getPhaseContent } from "./getPhaseContent";

const PHASES = Object.keys(SURVEY_PHASE_CONTENT) as SurveyPhase[];

describe("getPhaseContent()", () => {
  describe("given a run of a taker", () => {
    it.each(PHASES)("gives the content of the phase %s", (phase) => {
      expect(getPhaseContent(phase, false)).toBe(SURVEY_PHASE_CONTENT[phase]);
    });

    it("gives the content of the e-mail card", () => {
      expect(getPhaseContent("email-capture", false)).toBeDefined();
    });
  });

  describe("given a local run", () => {
    it.each([...LOCAL_RUN_UNDRAWN_PHASES])(
      "draws nothing in the phase %s",
      (phase) => {
        expect(getPhaseContent(phase, true)).toBeUndefined();
      },
    );

    it("gives the usual content in any other phase", () => {
      expect(getPhaseContent("questions", true)).toBe(
        SURVEY_PHASE_CONTENT.questions,
      );
    });

    it("draws nothing in a phase that has no content either", () => {
      expect(getPhaseContent("short-results", true)).toBeUndefined();
    });
  });
});
