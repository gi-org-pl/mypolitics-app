import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import {
  friendComparison,
  groupComparison,
  linkedComparison,
  moduleTaker,
  orientationComparison,
} from "../../ResultsComparison.fixtures";
import type { ComparisonViewProps } from "../../ResultsComparison.types";
import { ComparisonResults } from "./ComparisonResults";

const renderResults = (props: Partial<ComparisonViewProps> = {}) =>
  renderWithI18n(
    <ComparisonResults
      {...moduleTaker}
      comparison={friendComparison}
      {...props}
    />,
  );

const getRegionNames = () =>
  screen.getAllByRole("region").map((region) => region.ariaLabel);

const getMarks = () => screen.queryAllByRole("img", { name: /porównanie z/ });

describe("<ComparisonResults />", () => {
  describe("given a comparison with a friend", () => {
    it("draws every module of the taker, laid out as on their results", () => {
      renderResults();

      expect(screen.getAllByRole("region")).toHaveLength(
        moduleTaker.resolved.modules.length,
      );
      expect(getRegionNames()).toEqual(
        expect.arrayContaining(["Tożsamość", "Ideologie", "Partie", "Cechy"]),
      );
      expect(
        screen
          .getByRole("region", { name: "Tożsamość" })
          .closest("[data-column]"),
      ).toHaveAttribute("data-column", "end");
    });

    it("lays the friend over the bars, named as the friend", () => {
      renderResults();

      expect(getMarks().length).toBeGreaterThan(0);

      for (const mark of getMarks()) {
        expect(mark).toHaveAccessibleName(/porównanie z Znajomy: \d+%$/);
      }
    });

    it("hands each module what the friend scored, not what the taker did", () => {
      renderResults();

      const parties = within(screen.getByRole("region", { name: "Partie" }));

      expect(
        parties.getByRole("img", { name: "porównanie z Znajomy: 75%" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("img", {
          name: "Ekologia: 100%, porównanie z Znajomy: 100%",
        }),
      ).toBeInTheDocument();
    });

    it("draws no header: it stays the taker's, above the tabs", () => {
      renderResults();

      expect(
        screen.queryByRole("heading", { level: 1 }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a module the result of the taker does not draw", () => {
    it("does not draw it for the friend either", () => {
      renderResults({
        resolved: {
          ...moduleTaker.resolved,
          modules: moduleTaker.resolved.modules.filter(
            ({ type }) => type !== "horizontal_bar",
          ),
        },
      });

      expect(
        screen.queryByRole("region", { name: "Partie" }),
      ).not.toBeInTheDocument();
      expect(friendComparison.modules?.map(({ type }) => type)).toContain(
        "horizontal_bar",
      );
    });
  });

  describe("given a module the result of the friend does not draw", () => {
    it("draws it for the taker alone", () => {
      renderResults({
        comparison: {
          ...friendComparison,
          modules: friendComparison.modules?.filter(
            ({ type }) => type !== "single_axis",
          ),
        },
      });

      expect(
        screen.getByRole("img", { name: "Ekologia: 100%" }),
      ).toBeInTheDocument();
    });
  });

  describe("given an other side with no result", () => {
    it("draws the modules with nothing laid over them", () => {
      renderResults({ comparison: orientationComparison });

      expect(screen.getAllByRole("region")).toHaveLength(
        moduleTaker.resolved.modules.length,
      );
      expect(getMarks()).toHaveLength(0);
    });
  });

  describe("given a group", () => {
    it("draws the matrix of pairs first, then every module", () => {
      renderResults({ comparison: groupComparison });

      expect(getRegionNames()[0]).toBe("Zgodność par");
      expect(screen.getAllByRole("region")).toHaveLength(
        moduleTaker.resolved.modules.length + 1,
      );
      expect(screen.getAllByTestId("pair-matrix-cell")).toHaveLength(3);
    });

    it("lays every friend of the group over the bars of the axes, through every module that draws them", () => {
      renderResults({ comparison: groupComparison });

      // Two friends on each axis drawn: a marker per friend, none for one.
      const markers = screen.getAllByTestId("universal-axis-group-marker");

      expect(markers.length).toBeGreaterThan(0);
      expect(markers.length % groupComparison.friends.length).toBe(0);
    });
  });

  describe("given a group, on the rows of a ranking", () => {
    it("draws a marker per friend with a value on the row, and no single comparison", () => {
      renderResults({ comparison: groupComparison });

      // The ranking lists the parties linked to the identity, with no values
      // of the taker's; the first friend has a value on both, the second
      // answered as the taker did and has none.
      const rows = screen
        .getAllByTestId("ranked-row-name")
        .map((name) => within(name.closest("li") as HTMLElement));

      expect(
        rows.map(
          (row) => row.queryAllByTestId("universal-axis-group-marker").length,
        ),
      ).toEqual([1, 1]);
      expect(
        rows.flatMap((row) =>
          row.queryAllByTestId("universal-axis-comparison-image"),
        ),
      ).toEqual([]);
    });
  });

  describe("given one friend", () => {
    it("draws no matrix", () => {
      renderResults();

      expect(
        screen.queryByRole("region", { name: "Zgodność par" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a link opened by someone who is not in it", () => {
    it("names the result of the page in the matrix as its person, not as Ty", () => {
      renderResults({ comparison: linkedComparison });

      const matrix = screen.getByRole("region", { name: "Zgodność par" });

      expect(matrix).toHaveTextContent("Znajomy A");
      expect(matrix).not.toHaveTextContent("Ty");
    });
  });

  describe("given a group and a handler of its pairs", () => {
    it("makes every cell of the matrix the control that opens its pair", () => {
      const onPairOpen = vi.fn();

      renderResults({ comparison: groupComparison, onPairOpen });

      const cells = within(
        screen.getByRole("region", { name: "Zgodność par" }),
      ).getAllByRole("button");

      expect(cells).toHaveLength(3);

      fireEvent.click(cells[2]);

      expect(onPairOpen).toHaveBeenCalledWith(1, 2);
    });
  });
});
