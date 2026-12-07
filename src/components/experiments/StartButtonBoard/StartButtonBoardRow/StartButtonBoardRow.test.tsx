import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartButtonBoardRow } from "./StartButtonBoardRow";

describe("<StartButtonBoardRow />", () => {
  describe("when drawn", () => {
    it("names the concept, says what it shows and puts it on a light and a dark panel", () => {
      const { container } = renderWithI18n(
        <StartButtonBoardRow
          concept="compass"
          name="B. Compass"
          description="A needle sweeps."
          isMotionReduced
        />,
      );

      expect(
        screen.getByRole("region", { name: "B. Compass" }),
      ).toBeInTheDocument();
      expect(screen.getByText("A needle sweeps.")).toBeInTheDocument();
      expect(
        [...container.querySelectorAll("[data-surface]")].map((panel) =>
          panel.getAttribute("data-surface"),
        ),
      ).toEqual(["light", "dark"]);
    });
  });
});
