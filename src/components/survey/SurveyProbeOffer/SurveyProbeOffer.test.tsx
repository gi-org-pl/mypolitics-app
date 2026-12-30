import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { RESEARCH_PROBE_TAG } from "@/constants/research-probe";
import type { Survey } from "@/types/survey";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import { SurveyProbeOffer } from "./SurveyProbeOffer";

const PROMISE = "Odpowiedzi nie zostaną zapisane do wyników obecnego quizu.";
const NEUTRAL_HEADING = "W tym badaniu brakuje Twojego głosu";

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

const getText = () => screen.getByText(PROMISE, { exact: false });

describe("<SurveyProbeOffer />", () => {
  describe("given the survey of a study", () => {
    it("says what it is about, what it takes and what becomes of the answers", () => {
      renderOffer();

      expect(screen.getByRole("heading")).toHaveTextContent(
        "Powiedz, jak żyje się w Twojej okolicy",
      );
      expect(getText()).toHaveTextContent(
        `Współtwórz z nami badanie „Przykładowe badanie”. Mamy dla Ciebie 3 pytania, które zajmą Ci maks. 1 min. ${PROMISE}`,
      );
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it.each([
      [1, "1 pytanie, które zajmie Ci"],
      [2, "2 pytania, które zajmą Ci"],
      [10, "10 pytań, które zajmą Ci"],
      [22, "22 pytania, które zajmą Ci"],
    ])("counts its questions in Polish: %i", (count, words) => {
      renderOffer({
        questions: Array.from({ length: count }, (_, index) =>
          createSurveyQuestion(`p${index}`, ["Tak", "Nie"]),
        ),
      });

      expect(getText()).toHaveTextContent(words);
    });

    it("leaves no one-letter word at the end of a line of its heading", () => {
      renderOffer({ description: "Jak żyje się w Polsce" });

      expect(screen.getByRole("heading").textContent).toBe(
        "Jak żyje się w Polsce",
      );
    });

    it("is taken or passed with one press", () => {
      const { onTake, onPass } = renderOffer();

      fireEvent.click(
        screen.getByRole("button", { name: "Mam 1 min, wypełniam" }),
      );
      expect(onTake).toHaveBeenCalledTimes(1);
      expect(onPass).not.toHaveBeenCalled();

      fireEvent.click(screen.getByRole("button", { name: "Pomiń" }));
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
    it.each([
      ["it has no description", undefined],
      ["its description repeats its name", "Przykładowe badanie"],
    ])("has a heading that fits any study when %s", (_, description) => {
      renderOffer({ description });

      expect(screen.getByRole("heading")).toHaveTextContent(NEUTRAL_HEADING);
      expect(getText()).toHaveTextContent("„Przykładowe badanie”");
    });

    it("says nothing about its size when the time is not known", () => {
      renderOffer({ averageFinishTime: undefined });

      expect(getText()).toHaveTextContent(
        `Współtwórz z nami badanie „Przykładowe badanie”. ${PROMISE}`,
      );
      expect(
        screen.getByRole("button", { name: "Wypełniam" }),
      ).toBeInTheDocument();
    });

    it("leaves its name out when it has none", () => {
      renderOffer({ name: undefined, averageFinishTime: undefined });

      expect(getText().textContent).toBe(PROMISE);
    });
  });
});
