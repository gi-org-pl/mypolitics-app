import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QUESTIONS, SortableQuestions } from "./EditorSortableList.fixtures";

const order = () =>
  screen
    .getAllByRole("listitem")
    .map((item) => item.getAttribute("data-testid"));

describe("<EditorSortableList />", () => {
  describe("when an item is moved with its up and down", () => {
    it("reorders without a drag - the click path of every drag", () => {
      const onReorder = vi.fn();

      renderWithI18n(<SortableQuestions onReorder={onReorder} />);
      fireEvent.click(screen.getAllByRole("button", { name: "Niżej" })[0]);

      expect(onReorder).toHaveBeenCalledWith(["q2", "q1", "q3"]);
      expect(order()).toEqual(["question-q2", "question-q1", "question-q3"]);
    });

    it("moves an item up with its up", () => {
      const onReorder = vi.fn();

      renderWithI18n(<SortableQuestions onReorder={onReorder} />);
      fireEvent.click(screen.getAllByRole("button", { name: "Wyżej" })[1]);

      expect(onReorder).toHaveBeenCalledWith(["q1", "q3", "q2"]);
    });

    it("offers no up on the first item and no down on the last", () => {
      renderWithI18n(<SortableQuestions />);

      expect(screen.getAllByRole("button", { name: "Wyżej" })).toHaveLength(2);
      expect(screen.getAllByRole("button", { name: "Niżej" })).toHaveLength(2);
    });
  });

  describe("when an item is moved with the keyboard", () => {
    // jsdom lays nothing out: each item gets a box of its own, one under
    // another, so the keyboard sensor can tell where "down" is.
    beforeEach(() => {
      vi.spyOn(
        HTMLElement.prototype,
        "getBoundingClientRect",
      ).mockImplementation(function (this: HTMLElement) {
        const item = this.closest("[data-testid^='question-']");
        const index = item
          ? Object.keys(QUESTIONS).indexOf(
              item.getAttribute("data-testid")?.slice(9) ?? "",
            )
          : 0;
        const top = Math.max(index, 0) * 60;

        return {
          x: 0,
          y: top,
          top,
          left: 0,
          right: 300,
          bottom: top + 50,
          width: 300,
          height: 50,
          toJSON: () => ({}),
        };
      });
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it("picks it up with Space, moves it with an arrow and drops it with Space", async () => {
      const onReorder = vi.fn();

      renderWithI18n(<SortableQuestions onReorder={onReorder} />);
      const grip = screen.getByRole("button", {
        name: `Przeciągnij: ${QUESTIONS.q1}`,
      });

      grip.focus();
      // The sensor listens on the document from the next tick after the
      // pick-up.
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

      await press(grip, "Space", " ");
      await press(document, "ArrowDown", "ArrowDown");
      await press(document, "Space", " ");

      expect(onReorder).toHaveBeenCalledWith(["q2", "q1", "q3"]);
      expect(order()).toEqual(["question-q2", "question-q1", "question-q3"]);
    });

    it("offers no up on the first item and no down on the last", () => {
      renderWithI18n(<SortableQuestions />);

      expect(screen.getAllByRole("button", { name: "Wyżej" })).toHaveLength(2);
      expect(screen.getAllByRole("button", { name: "Niżej" })).toHaveLength(2);
    });
  });

  describe("when an item is moved with the keyboard", () => {
    // jsdom lays nothing out: each item gets a box of its own, one under
    // another, so the keyboard sensor can tell where "down" is.
    beforeEach(() => {
      vi.spyOn(
        HTMLElement.prototype,
        "getBoundingClientRect",
      ).mockImplementation(function (this: HTMLElement) {
        const item = this.closest("[data-testid^='question-']");
        const index = item
          ? Object.keys(QUESTIONS).indexOf(
              item.getAttribute("data-testid")?.slice(9) ?? "",
            )
          : 0;
        const top = Math.max(index, 0) * 60;

        return {
          x: 0,
          y: top,
          top,
          left: 0,
          right: 300,
          bottom: top + 50,
          width: 300,
          height: 50,
          toJSON: () => ({}),
        };
      });
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it("picks it up with Space, moves it with an arrow and drops it with Space", async () => {
      const onReorder = vi.fn();

      renderWithI18n(<SortableQuestions onReorder={onReorder} />);
      const grip = screen.getByRole("button", {
        name: `Przeciągnij: ${QUESTIONS.q1}`,
      });

      grip.focus();
      await act(async () => {
        fireEvent.keyDown(grip, { code: "Space", key: " " });
      });
      await act(async () => {
        fireEvent.keyDown(grip, { code: "ArrowDown", key: "ArrowDown" });
      });
      await act(async () => {
        fireEvent.keyDown(grip, { code: "Space", key: " " });
      });

      expect(onReorder).toHaveBeenCalledWith(["q2", "q1", "q3"]);
    });

    it("keeps the order when the drag is cancelled with Escape", async () => {
      const onReorder = vi.fn();

      renderWithI18n(<SortableQuestions onReorder={onReorder} />);
      const grip = screen.getByRole("button", {
        name: `Przeciągnij: ${QUESTIONS.q2}`,
      });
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

      grip.focus();
      await press(grip, "Enter", "Enter");
      await press(document, "ArrowDown", "ArrowDown");
      await press(document, "Escape", "Escape");

      expect(onReorder).not.toHaveBeenCalled();
      expect(order()).toEqual(["question-q1", "question-q2", "question-q3"]);
    });
  });
});
