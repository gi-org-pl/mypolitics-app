import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { BuildPiece } from "./BuildPiece";
import type { BuildPieceProps } from "./BuildPiece.types";

const renderPiece = (props: Partial<BuildPieceProps> = {}) => {
  const onAdd = vi.fn();

  renderWithI18n(
    <BuildPiece
      label="Tytuł"
      isBuilt={false}
      isNext={false}
      isNamed
      onAdd={onAdd}
      {...props}
    >
      <p>Kim jesteś?</p>
    </BuildPiece>,
  );

  return onAdd;
};

describe("<BuildPiece />", () => {
  describe("given the next piece of a quiz made by hand", () => {
    it("is a button that says it adds the piece", () => {
      const onAdd = renderPiece({ isNext: true });

      fireEvent.click(screen.getByRole("button", { name: "Dodaj: Tytuł" }));

      expect(onAdd).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a piece that waits its turn", () => {
    it("shows its name and nothing to press", () => {
      renderPiece();

      expect(screen.getByText("Tytuł")).toBeInTheDocument();
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.getByText("Kim jesteś?").parentElement).toHaveAttribute(
        "inert",
      );
    });

    it("is a nameless outline while an assistant makes the quiz", () => {
      renderPiece({ isNamed: false });

      expect(screen.queryByText("Tytuł")).not.toBeInTheDocument();
    });
  });

  describe("given a piece that is there", () => {
    it("shows it without the outline", () => {
      renderPiece({ isBuilt: true });

      expect(screen.queryByText("Tytuł")).not.toBeInTheDocument();
      expect(screen.getByText("Kim jesteś?").parentElement).not.toHaveAttribute(
        "inert",
      );
    });
  });
});
