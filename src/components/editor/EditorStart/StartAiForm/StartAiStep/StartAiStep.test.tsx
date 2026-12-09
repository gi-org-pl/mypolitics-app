import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartAiStep } from "./StartAiStep";

describe("<StartAiStep />", () => {
  describe("given a step", () => {
    it("is a region named by its heading, with what it holds", () => {
      renderWithI18n(
        <StartAiStep number={2} title="Skopiuj polecenie" headingId="step-2">
          <button type="button">Kopiuj</button>
        </StartAiStep>,
      );

      const step = screen.getByRole("region", { name: "Skopiuj polecenie" });

      expect(step).toContainElement(
        screen.getByRole("button", { name: "Kopiuj" }),
      );
      expect(screen.getByRole("heading", { level: 2 })).toHaveAttribute(
        "id",
        "step-2",
      );
    });

    it("shows its number as decoration only", () => {
      renderWithI18n(
        <StartAiStep number={3} title="Wklej odpowiedź" headingId="step-3">
          {null}
        </StartAiStep>,
      );

      expect(screen.getByText("3")).toHaveAttribute("aria-hidden", "true");
    });
  });
});
