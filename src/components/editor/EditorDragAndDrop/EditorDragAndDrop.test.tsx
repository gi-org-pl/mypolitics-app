import { act, fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PoolAndAnswers } from "./EditorDragAndDrop.fixtures";

describe("<EditorDragAndDrop />", () => {
  describe("given pills to drag and answers to drop on", () => {
    it("puts the drag listeners on each pill's grip, named for a screen reader", () => {
      renderWithI18n(<PoolAndAnswers />);

      const grips = document.querySelectorAll(
        "[aria-roledescription='draggable']",
      );

      expect(grips).toHaveLength(2);
      expect(
        screen.getByRole("button", { name: "Przeciągnij: Kierowca" }),
      ).toBe(grips[1]);
      expect(screen.getByText(/Aby podnieść, naciśnij spację/)).toBeTruthy();
    });

    it("keeps the click path: an answer's plus still opens the picker", () => {
      const onAdd = vi.fn();

      renderWithI18n(<PoolAndAnswers onAdd={onAdd} />);
      fireEvent.click(screen.getByRole("button", { name: /Zgadzam się/ }));

      expect(onAdd).toHaveBeenCalledWith("agree");
    });
  });

  describe("when a pill is picked up with the keyboard and dropped on nothing", () => {
    it("follows the pointer as the dragged pill, leaves a trace, and places nothing", async () => {
      Element.prototype.scrollIntoView = vi.fn();
      const onDrop = vi.fn();
      const press = async (
        target: Element | Document,
        code: string,
        key: string,
      ) => {
        await act(async () => {
          fireEvent.keyDown(target, { code, key });
          await new Promise((resolve) => setTimeout(resolve, 0));
        });
      };

      renderWithI18n(<PoolAndAnswers onDrop={onDrop} />);
      const grip = document.querySelectorAll<HTMLElement>(
        "[aria-roledescription='draggable']",
      )[0];

      grip.focus();
      await press(grip, "Space", " ");
      expect(screen.getAllByText("Rowerzysta")).toHaveLength(2);

      await press(document, "Space", " ");
      expect(onDrop).not.toHaveBeenCalled();
      expect(screen.getAllByText("Rowerzysta")).toHaveLength(1);
    });
  });
});
