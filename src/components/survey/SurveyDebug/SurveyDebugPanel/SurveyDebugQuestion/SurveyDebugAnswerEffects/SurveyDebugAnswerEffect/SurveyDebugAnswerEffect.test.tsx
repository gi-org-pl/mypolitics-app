import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyDebugAnswerEffect } from "./SurveyDebugAnswerEffect";

describe("<SurveyDebugAnswerEffect />", () => {
  describe("given an answer that feeds orientations", () => {
    it("shows its identifier, its text, its weight and the orientations, a nameless one by its identifier", () => {
      renderWithI18n(
        <ul>
          <SurveyDebugAnswerEffect
            effect={{
              answer: {
                id: "q1-a1",
                text: "Zdecydowanie za",
                weight: 2,
                orientationIds: ["left", "green"],
              },
              orientations: [
                createOrientation("left", "Lewica"),
                createOrientation("green"),
              ],
            }}
          />
        </ul>,
      );

      expect(screen.getByRole("listitem")).toHaveTextContent(
        "q1-a1 Zdecydowanie za (waga 2: Lewica, green)",
      );
    });
  });

  describe("given an answer that feeds none", () => {
    it("says so", () => {
      renderWithI18n(
        <ul>
          <SurveyDebugAnswerEffect
            effect={{
              answer: {
                id: "q1-a2",
                text: "Nie wiem",
                weight: 0,
                orientationIds: [],
              },
              orientations: [],
            }}
          />
        </ul>,
      );

      expect(screen.getByRole("listitem")).toHaveTextContent(
        "q1-a2 Nie wiem (waga 0: brak orientacji)",
      );
    });
  });
});
