import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SlideToDelete } from "./SlideToDelete";

// The track is 300 px wide and the knob 40 px, so the knob travels 252 px.
const measure = vi.spyOn(Element.prototype, "getBoundingClientRect");

beforeEach(() => {
  measure.mockImplementation(function (this: Element) {
    return {
      width: this.getAttribute("role") === "slider" ? 40 : 300,
    } as DOMRect;
  });
});

afterEach(() => measure.mockReset());

const knob = () => screen.getByRole("slider", { name: "Przesuń, aby usunąć" });

const drag = (to: number) => {
  fireEvent.pointerDown(knob(), { clientX: 10, pointerId: 1 });
  fireEvent.pointerMove(knob(), { clientX: 10 + to, pointerId: 1 });
  fireEvent.pointerUp(knob(), { clientX: 10 + to, pointerId: 1 });
};

describe("<SlideToDelete />", () => {
  describe("given nothing done yet", () => {
    it("shows the track's label and a knob at the start, as a slider at 0", () => {
      renderWithI18n(<SlideToDelete onDelete={vi.fn()} />);

      expect(screen.getByText("Przesuń, aby usunąć")).toBeTruthy();
      expect(knob().getAttribute("aria-valuenow")).toBe("0");
      expect(knob().style.left).toBe("4px");
    });
  });

  describe("when the knob is dragged to the end", () => {
    it("deletes", () => {
      const onDelete = vi.fn();

      renderWithI18n(<SlideToDelete onDelete={onDelete} />);
      drag(400);

      expect(onDelete).toHaveBeenCalledTimes(1);
      expect(knob().style.left).toBe("256px");
    });
  });

  describe("when the knob is let go halfway", () => {
    it("slides back and deletes nothing", () => {
      const onDelete = vi.fn();

      renderWithI18n(<SlideToDelete onDelete={onDelete} />);
      fireEvent.pointerDown(knob(), { clientX: 10, pointerId: 1 });
      fireEvent.pointerMove(knob(), { clientX: 136, pointerId: 1 });

      expect(knob().getAttribute("aria-valuenow")).toBe("50");
      expect(knob().className).not.toContain("transition");

      fireEvent.pointerUp(knob(), { pointerId: 1 });

      expect(onDelete).not.toHaveBeenCalled();
      expect(knob().style.left).toBe("4px");
      expect(knob().className).toContain("transition");
    });
  });

  describe("when the arrow keys are used", () => {
    it("moves a quarter of the way per press and deletes at the end", () => {
      const onDelete = vi.fn();

      renderWithI18n(<SlideToDelete onDelete={onDelete} />);
      fireEvent.keyDown(knob(), { key: "ArrowRight" });
      expect(knob().getAttribute("aria-valuenow")).toBe("25");

      fireEvent.keyDown(knob(), { key: "ArrowLeft" });
      expect(knob().getAttribute("aria-valuenow")).toBe("0");

      for (let press = 0; press < 4; press += 1) {
        fireEvent.keyDown(knob(), { key: "ArrowUp" });
      }

      expect(onDelete).toHaveBeenCalledTimes(1);
    });
  });

  describe("when Enter is pressed on the knob", () => {
    it("deletes once, and nothing moves it afterwards", () => {
      const onDelete = vi.fn();

      renderWithI18n(<SlideToDelete onDelete={onDelete} />);
      fireEvent.keyDown(knob(), { key: "Enter" });
      fireEvent.keyDown(knob(), { key: " " });
      drag(-100);

      expect(onDelete).toHaveBeenCalledTimes(1);
      expect(knob().getAttribute("aria-valuenow")).toBe("100");
    });
  });
});
