import { fireEvent, screen } from "@testing-library/react";
import { useContext } from "react";
import { describe, expect, it, vi } from "vitest";

import { SceneNoteContext } from "@/utils/module-scene/sceneNoteContext";

import { renderScene } from "./renderScene";

const Note = () => <p>{useContext(SceneNoteContext)}</p>;

describe("renderScene()", () => {
  describe("given a scene, the words of the author and a way out", () => {
    it("draws the scene in the dialog, with all of them", () => {
      const handleClose = vi.fn();

      renderScene(<Note />, "Słowa autora.", handleClose);

      expect(screen.getByRole("dialog", { name: "Scena" })).toContainElement(
        screen.getByText("Słowa autora."),
      );

      fireEvent.click(screen.getByRole("button", { name: "Zamknij okno" }));

      expect(handleClose).toHaveBeenCalledOnce();
    });
  });
});
