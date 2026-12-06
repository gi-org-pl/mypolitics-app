import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AgreementLevel, type PairMatrixCell } from "@/types/comparison";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MatrixCell } from "./MatrixCell";

const renderCell = (cell: PairMatrixCell, onOpen?: () => void) =>
  renderWithI18n(
    <table>
      <tbody>
        <tr>
          <MatrixCell
            cell={cell}
            firstName="Ty"
            secondName="Znajomy A"
            onOpen={onOpen}
          />
        </tr>
      </tbody>
    </table>,
  );

const scored: PairMatrixCell = {
  first: 0,
  second: 1,
  score: 68,
  level: AgreementLevel.StrongAgreement,
};

describe("<MatrixCell />", () => {
  describe("given a pair with a score", () => {
    it("shows the score on the tint of its step", () => {
      renderCell(scored);

      expect(screen.getByText("68%")).toBeVisible();
      expect(screen.getByText("68%").parentElement).toHaveClass(
        "bg-emerald-600/50",
      );
    });

    it("names both people and the score for assistive technology", () => {
      renderCell(scored);

      expect(screen.getByText("Ty i Znajomy A: 68%")).toHaveClass("sr-only");
    });
  });

  describe("given a pair with no score", () => {
    it("says so, on no tint", () => {
      renderCell({ first: 0, second: 1 });

      expect(
        screen.getByText("Ty i Znajomy A: brak wyniku"),
      ).toBeInTheDocument();
      expect(
        screen.getByTestId("pair-matrix-cell").firstElementChild,
      ).toHaveClass("bg-white");
    });
  });

  describe("given a handler", () => {
    it("is a control named with both people and the score", () => {
      const onOpen = vi.fn();

      renderCell(scored, onOpen);
      fireEvent.click(
        screen.getByRole("button", { name: "Ty i Znajomy A: 68%" }),
      );

      expect(onOpen).toHaveBeenCalledOnce();
    });
  });
});
