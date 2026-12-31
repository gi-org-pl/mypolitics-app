import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { SurveyPhase, SurveySession } from "@/types/survey";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { SurveyQuestionnaireProbeNote } from "./SurveyQuestionnaireProbeNote";

const UNDER_AGE: Partial<SurveySession> = {
  demographics: { age: "101" },
  areDemographicsGiven: true,
};
const HANDING_IN = [
  "results-calculation",
  "short-results",
] satisfies SurveyPhase[];

const renderNote = (overrides: Partial<SurveySession>) =>
  renderWithI18n(
    <SurveyQuestionnaireProbeNote
      session={{
        ...createStartedSession(createSurvey(), 5),
        phase: "results-calculation",
        probe: { surveyId: "probe", isAccepted: true },
        ...overrides,
      }}
    />,
  );

describe("<SurveyQuestionnaireProbeNote />", () => {
  describe("given answers that were not sent", () => {
    it.each(HANDING_IN)("says so to a taker under 16 in %s", (phase) => {
      renderNote({ ...UNDER_AGE, phase });

      expect(screen.getByRole("status")).toHaveTextContent(
        "Twoich odpowiedzi z badania nie wysłaliśmy i już je usunęliśmy, bo obejmuje ono osoby od 16 lat.",
      );
    });
  });

  describe("given nothing to say", () => {
    it("draws nothing for answers that are sent", () => {
      renderNote({ demographics: { age: "103" }, areDemographicsGiven: true });

      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });

    it("draws nothing for a survey that was not taken", () => {
      renderNote({
        ...UNDER_AGE,
        probe: { surveyId: "probe", isAccepted: false },
      });

      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });

    it("draws nothing before the hand-in", () => {
      renderNote({ ...UNDER_AGE, phase: "email-capture" });

      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });
  });
});
