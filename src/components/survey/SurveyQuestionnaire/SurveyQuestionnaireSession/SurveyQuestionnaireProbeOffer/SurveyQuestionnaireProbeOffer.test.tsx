import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import type { Survey } from "@/types/survey";
import { offerSessionProbe } from "@/utils/survey/probe/offerSessionProbe";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { renderPhaseContent } from "@/utils/vitest/survey/renderPhaseContent";

import { SurveyQuestionnaireProbeOffer } from "./SurveyQuestionnaireProbeOffer";

const renderOffer = (probe?: Survey) => {
  // The stores live as long as the module does: a quiz of its own.
  const survey = createSurvey({ id: crypto.randomUUID() });

  return renderPhaseContent(
    SurveyQuestionnaireProbeOffer,
    survey,
    offerSessionProbe(survey, createStartedSession(survey, 5), {
      id: "probe",
    }),
    probe,
  );
};

const createProbe = () => createProbeSurvey({ id: crypto.randomUUID() });

describe("<SurveyQuestionnaireProbeOffer />", () => {
  afterEach(() => {
    localStorage.clear();
  });

  describe("given the survey of a study", () => {
    it("asks, and offers to take part and to pass", () => {
      renderOffer(createProbe());

      expect(
        screen.getByRole("heading", { name: /tym badaniu brakuje/ }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Biorę udział" }),
      ).toBeEnabled();
      expect(
        screen.getByRole("button", { name: "Przejdź do wyniku" }),
      ).toBeEnabled();
    });

    it("goes to the survey when the taker takes part", () => {
      const { getSession } = renderOffer(createProbe());

      fireEvent.click(screen.getByRole("button", { name: "Biorę udział" }));

      expect(getSession().phase).toBe("probe");
      expect(getSession().probe?.isAccepted).toBe(true);
    });

    it("goes to the demographics when the taker passes, and keeps no earlier answers", () => {
      const probe = createProbe();
      const probeStore = getSurveySessionStore(probe);

      probeStore.setState(createStartedSession(probe, 2), true);

      const { getSession } = renderOffer(probe);

      fireEvent.click(
        screen.getByRole("button", { name: "Przejdź do wyniku" }),
      );

      expect(getSession().phase).toBe("demographics");
      expect(getSession().probe?.isAccepted).toBe(false);
      expect(probeStore.getState().entries).toEqual([]);
    });
  });

  describe("given a survey that is still being read", () => {
    it("says so and offers nothing", () => {
      renderOffer();

      expect(screen.getByRole("status")).toHaveTextContent(
        "Wczytywanie badania",
      );
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });
});
