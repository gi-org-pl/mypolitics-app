import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PairMatrix } from "./PairMatrix";
import { toPeople, toRows } from "./PairMatrix.fixtures";

const renderMatrix = (count: number, onPairOpen?: () => void) =>
  renderWithI18n(
    <PairMatrix
      people={toPeople(count)}
      rows={toRows(count)}
      onPairOpen={onPairOpen}
    />,
  );

describe("<PairMatrix />", () => {
  describe("given four people", () => {
    it("is a card named after what it shows", () => {
      renderMatrix(4);

      expect(
        screen.getByRole("region", { name: "Matryca zgodności" }),
      ).toBeVisible();
    });

    it("heads the columns with everyone but the last, and the rows with everyone but the first", () => {
      renderMatrix(4);

      const [head, ...rows] = screen.getAllByRole("row");

      expect(
        within(head)
          .getAllByRole("img")
          .map((icon) => icon.getAttribute("aria-label")),
      ).toEqual(["Ty", "Znajomy A", "Znajomy B"]);
      expect(
        rows.map((row) =>
          within(row)
            .getByRole("rowheader")
            .querySelector("[role=img]")
            ?.getAttribute("aria-label"),
        ),
      ).toEqual(["Znajomy A", "Znajomy B", "Znajomy C"]);
    });

    it("draws the lower triangle: each pair once", () => {
      renderMatrix(4);

      expect(screen.getAllByTestId("pair-matrix-cell")).toHaveLength(6);
      expect(
        screen
          .getAllByTestId("pair-matrix-cell")
          .map((cell) => cell.textContent),
      ).toEqual([
        "Ty i Znajomy A: 64%64%",
        "Ty i Znajomy B: 51%51%",
        "Znajomy A i Znajomy B: 47%47%",
        "Ty i Znajomy C: 38%38%",
        "Znajomy A i Znajomy C: 41%41%",
        "Znajomy B i Znajomy C: 55%55%",
      ]);
    });
  });

  describe("given six people", () => {
    it("draws all fifteen pairs", () => {
      renderMatrix(6);

      expect(screen.getAllByTestId("pair-matrix-cell")).toHaveLength(15);
    });
  });

  describe("given a handler", () => {
    it("makes each cell a control named with both people and the score, that opens the pair", () => {
      const onPairOpen = vi.fn();

      renderMatrix(3, onPairOpen);
      fireEvent.click(
        screen.getByRole("button", { name: "Znajomy A i Znajomy B: 47%" }),
      );

      expect(screen.getAllByRole("button", { name: /i Znajomy/ })).toHaveLength(
        3,
      );
      expect(onPairOpen).toHaveBeenCalledWith(1, 2);
    });
  });

  describe("given no handler", () => {
    it("draws the cells as text", () => {
      renderMatrix(3);

      expect(
        screen.queryByRole("button", { name: /i Znajomy/ }),
      ).not.toBeInTheDocument();
    });
  });
});
