import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { toPeople, toRows } from "../PairMatrix.fixtures";
import { MatrixRow } from "./MatrixRow";

const renderRow = (row: number) =>
  renderWithI18n(
    <table>
      <tbody>
        <MatrixRow
          people={toPeople(4)}
          cells={toRows(4)[row]}
          columnCount={3}
        />
      </tbody>
    </table>,
  );

describe("<MatrixRow />", () => {
  describe("given the first row", () => {
    it("heads it with its person, one cell, and empty cells for the rest", () => {
      renderRow(0);

      expect(screen.getByRole("rowheader")).toContainElement(
        screen.getByRole("img", { name: "Znajomy A" }),
      );
      expect(screen.getAllByTestId("pair-matrix-cell")).toHaveLength(1);
      expect(screen.getAllByRole("cell")).toHaveLength(3);
    });
  });

  describe("given the last row", () => {
    it("has a cell for everyone before its person", () => {
      renderRow(2);

      expect(screen.getAllByTestId("pair-matrix-cell")).toHaveLength(3);
      expect(screen.getAllByRole("cell")).toHaveLength(3);
    });
  });
});
