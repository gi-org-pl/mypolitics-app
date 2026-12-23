import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OpenQuestion, PoolAndAnswers } from "./EditorDragAndDrop.fixtures";

describe("<EditorDragAndDrop />", () => {
  describe("given pills to drag and answers to drop on", () => {
    it("puts the drag listeners on each whole pill, named for a screen reader", () => {
      renderWithI18n(<PoolAndAnswers />);

      const pills = document.querySelectorAll(
        "[aria-roledescription='draggable']",
      );

      expect(pills).toHaveLength(2);
      expect(
        screen.getByRole("button", { name: "Przeciągnij: Kierowca" }),
      ).toBe(pills[1]);
      expect(pills[1]).toBe(screen.getAllByTestId("orientation-pill")[1]);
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
      const pill = document.querySelectorAll<HTMLElement>(
        "[aria-roledescription='draggable']",
      )[0];

      pill.focus();
      await press(pill, "Space", " ");
      expect(screen.getAllByText("Rowerzysta")).toHaveLength(2);

      await press(document, "Space", " ");
      expect(onDrop).not.toHaveBeenCalled();
      expect(screen.getAllByText("Rowerzysta")).toHaveLength(1);
    });
  });

  describe("given an open question among closed ones", () => {
    // jsdom lays nothing out: the boxes are where a browser would put them.
    // The overlay of the drag says its box in its style.
    const BOXES: Record<string, [top: number, height: number]> = {
      q1: [0, 100],
      q2: [112, 480],
      a1: [260, 100],
      a2: [370, 100],
      q3: [604, 100],
    };

    beforeEach(() => {
      vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
        function (this: Element) {
          const id = this.closest("[data-testid]")?.getAttribute("data-testid");
          const { style } = this as HTMLElement;
          const [top, height] = BOXES[id ?? ""] ?? [
            Number.parseFloat(style.top) || 0,
            Number.parseFloat(style.height) || 0,
          ];

          return {
            x: 0,
            y: top,
            left: 0,
            top,
            right: 700,
            bottom: top + height,
            width: 700,
            height,
            toJSON: () => ({}),
          };
        },
      );
      Element.prototype.scrollIntoView = vi.fn();
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    const settle = (fire: () => void) =>
      act(async () => {
        fire();
        await new Promise((resolve) => setTimeout(resolve, 0));
      });

    it.each([
      ["q1", ["ArrowDown"], "q2"],
      ["q1", ["ArrowDown", "ArrowDown"], "q3"],
      ["q2", ["ArrowDown"], "q3"],
      ["q3", ["ArrowUp"], "q2"],
      ["q3", ["ArrowUp", "ArrowUp"], "q1"],
      ["q1", ["ArrowDown", "ArrowDown", "ArrowDown"], "q3"],
      ["a1", ["ArrowDown", "ArrowDown"], "a2"],
      ["a2", ["ArrowUp", "ArrowUp"], "a1"],
    ])(
      "moves %s with %j to the place of %s",
      async (activeId, codes, overId) => {
        const onDrop = vi.fn();

        renderWithI18n(<OpenQuestion onDrop={onDrop} />);
        const grip = screen.getByRole("button", {
          name: `Przeciągnij: ${activeId}`,
        });

        await settle(() => fireEvent.keyDown(grip, { code: "Space" }));
        for (const code of [...codes, "Space"]) {
          await settle(() => fireEvent.keyDown(document, { code }));
        }

        expect(onDrop).toHaveBeenCalledWith(
          expect.objectContaining({ type: "reorder", activeId, overId }),
        );
      },
    );

    it("takes a question dropped with the mouse on its answers", async () => {
      const onDrop = vi.fn();

      renderWithI18n(<OpenQuestion onDrop={onDrop} />);
      const grip = screen.getByRole("button", { name: "Przeciągnij: q3" });

      await settle(() =>
        fireEvent.mouseDown(grip, { clientX: 10, clientY: 650, button: 0 }),
      );
      await settle(() =>
        fireEvent.mouseMove(document, { clientX: 10, clientY: 600 }),
      );
      await settle(() =>
        fireEvent.mouseMove(document, { clientX: 10, clientY: 300 }),
      );
      await settle(() => fireEvent.mouseUp(document));

      expect(onDrop).toHaveBeenCalledWith({
        type: "reorder",
        listId: "questions",
        activeId: "q3",
        overId: "q2",
      });
    });
  });
});
