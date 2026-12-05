import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import {
  NOTHING_MOVED,
  RESULT_CONTRIBUTIONS,
} from "../ContributionsDialog.fixtures";
import { ContributionsMap } from "./ContributionsMap";

const renderMap = (contributions = RESULT_CONTRIBUTIONS) =>
  renderWithI18n(
    <ContributionsMap
      zoomWindow={contributions.window}
      arrows={contributions.arrows}
      position={contributions.position}
      description="Mapa przesunięć"
    />,
  );

describe("<ContributionsMap />", () => {
  it("is one image with the description it is given", () => {
    renderMap();

    expect(
      screen.getByRole("img", { name: "Mapa przesunięć" }),
    ).toBeInTheDocument();
  });

  describe("given the arrows of a result", () => {
    it("draws one numbered arrow per category that moved the position", () => {
      renderMap();

      expect(screen.getAllByTestId("contributions-arrow")).toHaveLength(2);
      expect(
        screen
          .getAllByTestId("contributions-arrow-number")
          .map((badge) => badge.textContent),
      ).toEqual(["1", "2"]);
    });

    it("draws each arrow in its category's colour", () => {
      renderMap();

      const [first] = screen.getAllByTestId("contributions-arrow");

      expect(first.querySelector("polygon")).toHaveAttribute(
        "fill",
        RESULT_CONTRIBUTIONS.arrows[0].color,
      );
    });

    it("writes how much the map is magnified", () => {
      renderMap();

      expect(screen.getByTestId("contributions-scale")).toHaveTextContent(
        "×3.3",
      );
    });

    it("draws the dot of the result inside the map", () => {
      renderMap();

      const dot = screen.getByTestId("contributions-dot");
      const left = Number.parseFloat(dot.style.left);
      const top = Number.parseFloat(dot.style.top);

      expect(left).toBeGreaterThan(0);
      expect(left).toBeLessThan(100);
      expect(top).toBeGreaterThan(0);
      expect(top).toBeLessThan(100);
    });
  });

  describe("given a result whose answers moved nothing", () => {
    it("draws no arrow", () => {
      renderMap(NOTHING_MOVED);

      expect(screen.queryAllByTestId("contributions-arrow")).toHaveLength(0);
      expect(screen.getByTestId("contributions-dot")).toBeInTheDocument();
    });
  });
});
