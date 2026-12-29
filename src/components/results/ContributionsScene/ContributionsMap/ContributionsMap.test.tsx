import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  AT_THE_BOTTOM_LEFT,
  AT_THE_TOP_RIGHT,
  NOTHING_MOVED,
  RESULT_CONTRIBUTIONS,
  RESULT_REGION,
} from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { ContributionsMap } from "./ContributionsMap";
import { WINDOW_INSET, WINDOW_VIEW_SIZE } from "./ContributionsMap.constants";
import type { ContributionsMapProps } from "./ContributionsMap.types";

const renderMap = (
  contributions = RESULT_CONTRIBUTIONS,
  props: Partial<ContributionsMapProps> = {},
) =>
  renderWithI18n(
    <ContributionsMap
      zoomWindow={contributions.window}
      arrows={contributions.arrows}
      position={contributions.position}
      description="Mapa przesunięć"
      {...props}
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

  // The dot is 24 px across; at the inset it stays whole on a map of 300 px
  // and more.
  describe.each([
    ["the top right corner", AT_THE_TOP_RIGHT, WINDOW_VIEW_SIZE - WINDOW_INSET],
    ["the bottom left corner", AT_THE_BOTTOM_LEFT, WINDOW_INSET],
  ])("given a result at %s of the map", (_, contributions, edge) => {
    it("draws the dot at the inset, not on the frame", () => {
      renderMap(contributions);

      const dot = screen.getByTestId("contributions-dot");

      expect(Number.parseFloat(dot.style.left)).toBeCloseTo(edge, 9);
      expect(Number.parseFloat(dot.style.top)).toBeCloseTo(
        WINDOW_VIEW_SIZE - edge,
        9,
      );
    });
  });

  describe("given the region of the result", () => {
    it("draws it over the quadrants and below the arrows", () => {
      renderWithI18n(
        <ContributionsMap
          zoomWindow={RESULT_CONTRIBUTIONS.window}
          arrows={RESULT_CONTRIBUTIONS.arrows}
          position={RESULT_CONTRIBUTIONS.position}
          description="Mapa przesunięć"
          region={RESULT_REGION}
        />,
      );

      const region = screen.getByTestId("contributions-region");
      const [quadrant] = screen.getAllByTestId("contributions-quadrant");
      const [arrow] = screen.getAllByTestId("contributions-arrow");

      expect(
        quadrant.compareDocumentPosition(region) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        region.compareDocumentPosition(arrow) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });
  });

  describe("given no region", () => {
    it("draws none", () => {
      renderMap();

      expect(screen.queryByTestId("contributions-region")).toBeNull();
    });
  });

  describe("given a way that is still being walked", () => {
    it("draws the dot where it is now and hides the arrows ahead of it", () => {
      const { arrows } = RESULT_CONTRIBUTIONS;

      renderMap(RESULT_CONTRIBUTIONS, {
        dot: { x: 0, y: 0 },
        hiddenIds: [arrows[0].categoryId, arrows[2].categoryId],
      });

      const { centre, half } = RESULT_CONTRIBUTIONS.window;
      const left = 50 - (centre.x / half) * (50 - WINDOW_INSET);

      expect(
        Number.parseFloat(screen.getByTestId("contributions-dot").style.left),
      ).toBeCloseTo(left, 5);

      for (const arrow of screen.getAllByTestId("contributions-arrow"))
        expect(arrow).toHaveStyle({ opacity: "0" });

      for (const number of screen.getAllByTestId("contributions-arrow-number"))
        expect(number).toHaveClass("opacity-0");
    });
  });

  describe("given a dot that left the result", () => {
    it("keeps a ring at the result", () => {
      renderMap(RESULT_CONTRIBUTIONS, {
        position: { x: 0, y: 0 },
        ownPlace: RESULT_CONTRIBUTIONS.position,
      });

      const ring = screen.getByTestId("own-place");
      const dot = screen.getByTestId("contributions-dot");

      expect(ring.style.left).not.toBe(dot.style.left);
      expect(
        ring.compareDocumentPosition(dot) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });
  });

  describe("given a dot at the result", () => {
    it("draws no ring", () => {
      renderMap();

      expect(screen.queryByTestId("own-place")).toBeNull();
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
