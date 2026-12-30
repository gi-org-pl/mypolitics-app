import { fireEvent, screen } from "@testing-library/react";
import { useContext } from "react";
import { describe, expect, it, vi } from "vitest";

import {
  INFO_DIALOG_SHEET_CLASS_NAME,
  INFO_DIALOG_STICKY_HEADER_CLASS_NAME,
} from "@/constants/dialog";
import { SceneNoteContext } from "@/utils/module-scene/sceneNoteContext";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SceneDialog } from "./SceneDialog";
import { WIDE_DIALOG_CLASS_NAME } from "./SceneDialog.constants";
import type { SceneDialogProps } from "./SceneDialog.types";

const Note = () => <p>{useContext(SceneNoteContext)}</p>;

const renderDialog = (props: Partial<SceneDialogProps> = {}) => {
  const onClose = vi.fn();

  renderWithI18n(
    <SceneDialog
      title="Kompas"
      descriptionId="words"
      isOpen
      onClose={onClose}
      {...props}
    >
      <p id="words">Jak czytać kompas.</p>
      <Note />
    </SceneDialog>,
  );

  return { onClose };
};

describe("<SceneDialog />", () => {
  describe("given a scene", () => {
    it("is a dialog with its name, its description and the way out", () => {
      const { onClose } = renderDialog();

      expect(
        screen.getByRole("dialog", { name: "Kompas" }),
      ).toHaveAccessibleDescription("Jak czytać kompas.");

      fireEvent.click(screen.getByRole("button", { name: "Zamknij okno" }));
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("hands the scene the words of the author", () => {
      renderDialog({ note: "Słowa autora." });

      expect(screen.getByText("Słowa autora.")).toBeVisible();
    });

    it("draws one way out and no footer", () => {
      renderDialog();

      expect(
        screen.queryByRole("button", { name: "Zamknij" }),
      ).not.toBeInTheDocument();
      expect(screen.getByRole("dialog").children).toHaveLength(2);
    });

    it("is a sheet on a phone, with its title and the way out always in view", () => {
      renderDialog();

      expect(screen.getByRole("dialog")).toHaveClass(
        INFO_DIALOG_SHEET_CLASS_NAME,
        INFO_DIALOG_STICKY_HEADER_CLASS_NAME,
      );
    });
  });

  describe("given a wide scene", () => {
    it("has room for it from the tablet up, and only then", () => {
      renderDialog({ isWide: true });

      expect(screen.getByRole("dialog")).toHaveClass(WIDE_DIALOG_CLASS_NAME);
    });

    it("stays narrow by default", () => {
      renderDialog();

      expect(screen.getByRole("dialog")).not.toHaveClass("md:w-208");
    });
  });
});
