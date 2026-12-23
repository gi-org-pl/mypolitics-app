import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { RankedEntry } from "@/components/results/RankedRow/RankedRow.types";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { HorizontalBarChartRows } from "./HorizontalBarChartRows";

const entry = (name: string, value?: number): RankedEntry => ({
  orientation: createOrientation(name.toLowerCase(), name),
  value,
});

const RANKING = [entry("Alfa", 90), entry("Beta", 70), entry("Gamma")];

const getNames = (): (string | null)[] =>
  screen.getAllByTestId("ranked-row-name").map((name) => name.textContent);

describe("<HorizontalBarChartRows />", () => {
  describe("given a ranking", () => {
    it("renders one list item with a ranked row per entry, in the given order", () => {
      renderWithI18n(
        <ol>
          <HorizontalBarChartRows ranking={RANKING} />
        </ol>,
      );

      const items = screen.getAllByRole("listitem");

      expect(items).toHaveLength(3);
      expect(getNames()).toEqual(["Alfa", "Beta", "Gamma"]);
      expect(
        within(items[0]).getByRole("img", { name: "Alfa: 90%" }),
      ).toBeInTheDocument();
      expect(
        within(items[2]).getByRole("img", { name: "Brak wyniku" }),
      ).toBeInTheDocument();
    });
  });

  describe("given the same orientation twice", () => {
    it("renders it twice", () => {
      renderWithI18n(
        <ol>
          <HorizontalBarChartRows
            ranking={[entry("Alfa", 50), entry("Alfa", 20)]}
          />
        </ol>,
      );

      expect(getNames()).toEqual(["Alfa", "Alfa"]);
    });
  });

  describe("given a comparison", () => {
    it("passes each orientation its own value and leaves the others without an overlay", () => {
      renderWithI18n(
        <ol>
          <HorizontalBarChartRows
            ranking={RANKING}
            comparison={{
              orientation: { id: "ania", type: "person", name: "Ania" },
              values: { beta: 30, zulu: 50 },
            }}
          />
        </ol>,
      );

      expect(
        screen.getByRole("img", { name: "Beta: 70%, porównanie z Ania: 30%" }),
      ).toBeInTheDocument();
      expect(
        screen.getAllByTestId("universal-axis-comparison-image"),
      ).toHaveLength(1);
    });
  });

  describe("given a group", () => {
    it("draws on each row a marker for everyone of the group with a value for it, and no single comparison", () => {
      renderWithI18n(
        <ol>
          <HorizontalBarChartRows
            ranking={RANKING}
            comparison={{
              orientation: { id: "ania", type: "person", name: "Ania" },
              values: { alfa: 30 },
            }}
            comparisons={[
              {
                orientation: { id: "ania", type: "person", name: "Ania" },
                values: { alfa: 30 },
              },
              {
                orientation: { id: "bartek", type: "person", name: "Bartek" },
                values: { alfa: 60, beta: 10 },
              },
            ]}
          />
        </ol>,
      );

      const items = screen.getAllByRole("listitem");

      expect(
        within(items[0]).getAllByTestId("universal-axis-group-marker"),
      ).toHaveLength(2);
      expect(
        within(items[1]).getAllByTestId("universal-axis-group-marker"),
      ).toHaveLength(1);
      expect(
        within(items[2]).queryByTestId("universal-axis-group-marker"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("universal-axis-comparison-image"),
      ).not.toBeInTheDocument();
    });

    it("draws bars when only someone of the group has a value", () => {
      renderWithI18n(
        <ol>
          <HorizontalBarChartRows
            ranking={[entry("Alfa"), entry("Beta")]}
            comparisons={[
              {
                orientation: { id: "bartek", type: "person", name: "Bartek" },
                values: { beta: 10 },
              },
            ]}
          />
        </ol>,
      );

      expect(
        screen.queryByTestId("orientation-avatar"),
      ).not.toBeInTheDocument();
      expect(screen.getAllByTestId("universal-axis-group-marker")).toHaveLength(
        1,
      );
    });
  });

  describe("given a ranking none of whose entries has a value", () => {
    it("lists the names, each with the mark of its orientation and no bar", () => {
      renderWithI18n(
        <ol>
          <HorizontalBarChartRows ranking={[entry("Alfa"), entry("Beta")]} />
        </ol>,
      );

      expect(getNames()).toEqual(["Alfa", "Beta"]);
      expect(screen.getAllByTestId("orientation-avatar")).toHaveLength(2);
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });

  describe("given a ranking where only some entries have a value", () => {
    it("draws a bar on every row, an empty one where the value is missing", () => {
      renderWithI18n(
        <ol>
          <HorizontalBarChartRows ranking={RANKING} />
        </ol>,
      );

      expect(screen.getAllByRole("img")).toHaveLength(3);
      expect(
        screen.queryByTestId("orientation-avatar"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given an empty ranking", () => {
    it("renders no list items", () => {
      renderWithI18n(
        <ol>
          <HorizontalBarChartRows ranking={[]} />
        </ol>,
      );

      expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    });
  });

  describe("when new values change the order of the rows", () => {
    const slide = vi.fn();

    beforeEach(() => {
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: false })),
      );
      // Every row is 40 px tall: its place is its position in the list.
      vi.spyOn(HTMLElement.prototype, "offsetTop", "get").mockImplementation(
        function (this: HTMLElement) {
          return (
            Array.from(this.parentElement?.children ?? []).indexOf(this) * 40
          );
        },
      );
      HTMLElement.prototype.animate = slide;
    });

    afterEach(() => {
      vi.unstubAllGlobals();
      vi.restoreAllMocks();
      slide.mockReset();
      delete (HTMLElement.prototype as Partial<HTMLElement>).animate;
    });

    it("keeps each row and slides it to its new place instead of drawing it anew", () => {
      const { rerender } = renderWithI18n(
        <ol>
          <HorizontalBarChartRows
            ranking={[entry("Alfa", 90), entry("Beta", 70)]}
          />
        </ol>,
      );
      const [alfa, beta] = screen.getAllByRole("listitem");

      rerender(
        <I18nProvider i18n={i18n}>
          <ol>
            <HorizontalBarChartRows
              ranking={[entry("Beta", 95), entry("Alfa", 60)]}
            />
          </ol>
        </I18nProvider>,
      );

      expect(getNames()).toEqual(["Beta", "Alfa"]);
      expect(screen.getAllByRole("listitem")).toEqual([beta, alfa]);
      expect(slide.mock.contexts).toEqual([beta, alfa]);
    });
  });

  describe("when rows are added to the list", () => {
    it("fades every row in as it appears", () => {
      renderWithI18n(
        <ol>
          <HorizontalBarChartRows ranking={RANKING} />
        </ol>,
      );

      for (const item of screen.getAllByRole("listitem")) {
        expect(item).toHaveClass(...FADE_IN_CLASS_NAME.split(" "));
      }
    });
  });
});
