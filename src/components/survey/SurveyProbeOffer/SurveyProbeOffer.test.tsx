import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { RESEARCH_PROBE_TAG } from "@/constants/research-probe";
import type { Survey } from "@/types/survey";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";

import { SurveyProbeOffer } from "./SurveyProbeOffer";

const PROMISE = "Odpowiedzi zapiszemy osobno, bez wyniku quizu.";

const renderOffer = (overrides: Partial<Survey> = {}) => {
  const onTake = vi.fn();
  const onPass = vi.fn();

  renderWithI18n(
    <SurveyProbeOffer
      survey={createProbeSurvey(overrides)}
      onTake={onTake}
      onPass={onPass}
    />,
  );

  return { onTake, onPass };
};

describe("<SurveyProbeOffer />", () => {
  describe("given the survey of a study", () => {
    it("says what it is about, what it takes and what becomes of the answers", () => {
      renderOffer();

      expect(screen.getByRole("heading")).toHaveTextContent(
        "W tym badaniu brakuje Twojego głosu",
      );
      expect(screen.getByText(/^Sprawdzamy, jak ludzie/)).toBeInTheDocument();
      expect(screen.getByText(/^3 pytania, .*\.$/)).toBeInTheDocument();
      expect(screen.getByText(PROMISE, { exact: false })).toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("is taken or passed with one press", () => {
      const { onTake, onPass } = renderOffer();

      fireEvent.click(screen.getByRole("button", { name: "Biorę udział" }));
      expect(onTake).toHaveBeenCalledTimes(1);
      expect(onPass).not.toHaveBeenCalled();

      fireEvent.click(
        screen.getByRole("button", { name: "Przejdź do wyniku" }),
      );
      expect(onTake).toHaveBeenCalledTimes(1);
      expect(onPass).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a study paid for by a programme", () => {
    it("carries the marking of that programme", () => {
      renderOffer({ tags: [RESEARCH_PROBE_TAG, "funding-fm"] });

      expect(
        screen.getByRole("img", { name: /Fundusz Młodzieżowy/ }),
      ).toBeInTheDocument();
    });
  });

  describe("given a survey that says little about itself", () => {
    it("names it when it has no description", () => {
      renderOffer({ description: undefined });

      expect(screen.getByText("Przykładowe badanie")).toBeInTheDocument();
    });

    it("leaves out what is not known", () => {
      renderOffer({
        name: undefined,
        description: undefined,
        averageFinishTime: undefined,
        questions: [],
      });

      expect(screen.getByRole("heading")).toBeInTheDocument();
      expect(screen.getByText(PROMISE)).toBeInTheDocument();
      expect(screen.queryByText(/pyta/)).not.toBeInTheDocument();
    });
  });
});
