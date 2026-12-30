import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import {
  INFO_DIALOG_SHEET_CLASS_NAME,
  INFO_DIALOG_STICKY_HEADER_CLASS_NAME,
} from "@/constants/dialog";
import { useSceneValue } from "@/utils/module-scene/useSceneValue";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SceneDialog } from "./SceneDialog";
import {
  FOOTER_ROOM_CLASS_NAME,
  WIDE_DIALOG_CLASS_NAME,
} from "./SceneDialog.constants";
import type { SceneDialogProps } from "./SceneDialog.types";

const Toy = () => {
  const [value, change] = useSceneValue("result");

  return (
    <button type="button" onClick={() => change("moved")}>
      {value}
    </button>
  );
};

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
      <Toy />
    </SceneDialog>,
  );

  return { onClose };
};

const queryWayBack = () =>
  screen.queryByRole("button", { name: "Wróć do wyniku" });

describe("<SceneDialog />", () => {
  describe("given nothing was changed", () => {
    it("is a dialog with its name, its description and the way out", () => {
      const { onClose } = renderDialog();

      expect(
        screen.getByRole("dialog", { name: "Kompas" }),
      ).toHaveAccessibleDescription("Jak czytać kompas.");
      expect(queryWayBack()).not.toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Zamknij okno" }));
      expect(onClose).toHaveBeenCalledTimes(1);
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

  describe("when something in the scene is changed", () => {
    it("offers the way back, which puts the result back and keeps the focus in the scene", () => {
      renderDialog();

      fireEvent.click(screen.getByRole("button", { name: "result" }));
      expect(screen.getByRole("button", { name: "moved" })).toBeInTheDocument();

      fireEvent.click(queryWayBack() as HTMLElement);

      const toy = screen.getByRole("button", { name: "result" });

      expect(queryWayBack()).not.toBeInTheDocument();
      expect(document.activeElement).toBe(toy.parentElement);
    });
  });

  describe("given a wide scene", () => {
    it("has room for it from the tablet up, and only then", () => {
      renderDialog({ isWide: true });

      expect(screen.getByRole("dialog")).toHaveClass(WIDE_DIALOG_CLASS_NAME);
    });

    it("keeps the room of its footer until a change brings the footer", () => {
      renderDialog({ isWide: true });

      const dialog = screen.getByRole("dialog");

      expect(dialog).toHaveClass(FOOTER_ROOM_CLASS_NAME);

      fireEvent.click(screen.getByRole("button", { name: "result" }));

      expect(dialog).not.toHaveClass(FOOTER_ROOM_CLASS_NAME);
      expect(dialog.children).toHaveLength(3);
    });

    it("keeps no such room when nothing in it can be changed", () => {
      renderDialog({ isWide: true, isStill: true });

      expect(screen.getByRole("dialog")).not.toHaveClass(
        FOOTER_ROOM_CLASS_NAME,
      );
    });

    it("stays narrow by default", () => {
      renderDialog();

      expect(screen.getByRole("dialog")).not.toHaveClass("md:w-208");
    });
  });
});
