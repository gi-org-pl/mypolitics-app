import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SlideToConfirm } from "./SlideToConfirm";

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

describe("<SlideToConfirm />", () => {
  describe("given nothing done yet", () => {
    it("shows the track's label and a knob at the start, as a slider at 0", () => {
      renderWithI18n(<SlideToConfirm onConfirm={vi.fn()} />);

      expect(screen.getByText("Przesuń, aby usunąć")).toBeTruthy();
      expect(knob().getAttribute("aria-valuenow")).toBe("0");
      expect(knob().style.left).toBe("4px");
    });
  });

  describe("when the knob is dragged to the end", () => {
    it("confirms", () => {
      const onConfirm = vi.fn();

      renderWithI18n(<SlideToConfirm onConfirm={onConfirm} />);
      drag(400);

      expect(onConfirm).toHaveBeenCalledTimes(1);
      expect(knob().style.left).toBe("256px");
    });
  });

  describe("when the knob is let go halfway", () => {
    it("slides back and confirms nothing", () => {
      const onConfirm = vi.fn();

      renderWithI18n(<SlideToConfirm onConfirm={onConfirm} />);
      fireEvent.pointerDown(knob(), { clientX: 10, pointerId: 1 });
      fireEvent.pointerMove(knob(), { clientX: 136, pointerId: 1 });

      expect(knob().getAttribute("aria-valuenow")).toBe("50");
      expect(knob().className).not.toContain("transition");

      fireEvent.pointerUp(knob(), { pointerId: 1 });

      expect(onConfirm).not.toHaveBeenCalled();
      expect(knob().style.left).toBe("4px");
      expect(knob().className).toContain("transition");
    });
  });

  describe("when the arrow keys are used", () => {
    it("moves a quarter of the way per press and confirms at the end", () => {
      const onConfirm = vi.fn();

      renderWithI18n(<SlideToConfirm onConfirm={onConfirm} />);
      fireEvent.keyDown(knob(), { key: "ArrowRight" });
      expect(knob().getAttribute("aria-valuenow")).toBe("25");

      fireEvent.keyDown(knob(), { key: "ArrowLeft" });
      expect(knob().getAttribute("aria-valuenow")).toBe("0");

      for (let press = 0; press < 4; press += 1) {
        fireEvent.keyDown(knob(), { key: "ArrowUp" });
      }

      expect(onConfirm).toHaveBeenCalledTimes(1);
    });
  });

  describe("when Enter is pressed on the knob", () => {
    it("confirms once, and nothing moves it afterwards", () => {
      const onConfirm = vi.fn();

      renderWithI18n(<SlideToConfirm onConfirm={onConfirm} />);
      fireEvent.keyDown(knob(), { key: "Enter" });
      fireEvent.keyDown(knob(), { key: " " });
      drag(-100);

      expect(onConfirm).toHaveBeenCalledTimes(1);
      expect(knob().getAttribute("aria-valuenow")).toBe("100");
    });
  });

  describe("given its own label and icon", () => {
    it("shows the label on the track, names the slider with it and puts the icon on the knob", () => {
      renderWithI18n(
        <SlideToConfirm
          onConfirm={vi.fn()}
          label="Przesuń, aby zawiesić"
          icon="/icons/lock.svg"
        />,
      );

      const slider = screen.getByRole("slider", {
        name: "Przesuń, aby zawiesić",
      });

      expect(screen.getByText("Przesuń, aby zawiesić")).toBeTruthy();
      expect(
        slider.querySelector("span")?.getAttribute("style") ?? "",
      ).toContain("/icons/lock.svg");
    });
  });

  describe("given it is disabled", () => {
    it("says so, and neither the pointer nor Enter moves the knob", () => {
      const onConfirm = vi.fn();

      renderWithI18n(<SlideToConfirm onConfirm={onConfirm} isDisabled />);
      drag(260);
      fireEvent.keyDown(knob(), { key: "Enter" });

      expect(knob().getAttribute("aria-disabled")).toBe("true");
      expect(knob().getAttribute("aria-valuenow")).toBe("0");
      expect(onConfirm).not.toHaveBeenCalled();
    });
  });

  describe("when it is enabled again after a confirmation", () => {
    it("brings the knob back to the start, ready for another try", () => {
      const onConfirm = vi.fn();
      const { rerender } = renderWithI18n(
        <SlideToConfirm onConfirm={onConfirm} />,
      );

      fireEvent.keyDown(knob(), { key: "Enter" });
      rerender(
        <I18nProvider i18n={i18n}>
          <SlideToConfirm onConfirm={onConfirm} isDisabled />
        </I18nProvider>,
      );
      rerender(
        <I18nProvider i18n={i18n}>
          <SlideToConfirm onConfirm={onConfirm} />
        </I18nProvider>,
      );

      expect(knob().getAttribute("aria-valuenow")).toBe("0");

      fireEvent.keyDown(knob(), { key: "Enter" });

      expect(onConfirm).toHaveBeenCalledTimes(2);
    });
  });
});
