import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PointHandle } from "./PointHandle";

// The map is 200 px wide and high, so 10 px are a tenth of an axis' half.
const renderHandle = (point = { x: 0, y: 0 }) => {
  const onMove = vi.fn();
  const onHoldChange = vi.fn();

  renderWithI18n(
    <PointHandle
      point={point}
      description="Środek"
      onMove={onMove}
      onHoldChange={onHoldChange}
    />,
  );

  return { onMove, onHoldChange, handle: screen.getByRole("slider") };
};

describe("<PointHandle />", () => {
  beforeEach(() => {
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, 200, 200),
    );
    Object.defineProperty(Element.prototype, "setPointerCapture", {
      configurable: true,
      value: vi.fn(),
    });
  });

  afterEach(async () => {
    // The click of a press is dropped until the task of its release is over.
    await new Promise((resolve) => setTimeout(resolve));
    vi.restoreAllMocks();
    Reflect.deleteProperty(Element.prototype, "setPointerCapture");
  });

  describe("given a screen reader", () => {
    it("is a named slider that says where the point is", () => {
      const { handle } = renderHandle({ x: 0.4, y: 0 });

      expect(handle).toHaveAccessibleName("Punkt na mapie");
      expect(handle).toHaveAttribute("aria-valuetext", "Środek");
      expect(handle).toHaveAttribute("aria-valuenow", "0.4");
    });
  });

  describe("when an arrow key is pressed", () => {
    it.each([
      ["ArrowLeft", { x: -0.1, y: 0 }],
      ["ArrowRight", { x: 0.1, y: 0 }],
      ["ArrowUp", { x: 0, y: 0.1 }],
      ["ArrowDown", { x: 0, y: -0.1 }],
    ])("moves the point its way, not the page: %s", (key, point) => {
      const { handle, onMove } = renderHandle();

      expect(fireEvent.keyDown(handle, { key })).toBe(false);
      expect(onMove).toHaveBeenCalledExactlyOnceWith(point);
    });

    it("leaves every other key to the page", () => {
      const { handle, onMove } = renderHandle();

      expect(fireEvent.keyDown(handle, { key: "Tab" })).toBe(true);
      expect(onMove).not.toHaveBeenCalled();
    });
  });

  describe("when the handle is dragged", () => {
    it("moves the point as far as the pointer, from where it was picked up", () => {
      const { handle, onMove, onHoldChange } = renderHandle();

      fireEvent.pointerDown(handle, {
        pointerId: 1,
        clientX: 110,
        clientY: 90,
      });
      expect(onHoldChange).toHaveBeenLastCalledWith(true);

      fireEvent.pointerMove(handle, {
        pointerId: 1,
        clientX: 160,
        clientY: 90,
      });
      expect(onMove).toHaveBeenLastCalledWith({ x: 0.5, y: 0 });

      fireEvent.pointerMove(handle, {
        pointerId: 1,
        clientX: 900,
        clientY: 90,
      });
      expect(onMove).toHaveBeenLastCalledWith({ x: 1, y: 0 });
    });

    it("lets it go once, wherever the pointer is", () => {
      const { handle, onMove, onHoldChange } = renderHandle();

      fireEvent.pointerDown(handle, {
        pointerId: 1,
        clientX: 100,
        clientY: 100,
      });
      fireEvent.pointerUp(handle, { pointerId: 1 });
      fireEvent.lostPointerCapture(handle, { pointerId: 1 });
      expect(onHoldChange.mock.calls).toEqual([[true], [false]]);

      fireEvent.pointerMove(handle, {
        pointerId: 1,
        clientX: 150,
        clientY: 100,
      });
      expect(onMove).not.toHaveBeenCalled();
    });

    it("ignores a second finger and the other buttons of a mouse", () => {
      const { handle, onMove, onHoldChange } = renderHandle();

      fireEvent.pointerDown(handle, { pointerId: 1, button: 2 });
      expect(onHoldChange).not.toHaveBeenCalled();

      fireEvent.pointerDown(handle, {
        pointerId: 1,
        clientX: 100,
        clientY: 100,
      });
      fireEvent.pointerMove(handle, {
        pointerId: 2,
        clientX: 150,
        clientY: 100,
      });
      expect(onMove).not.toHaveBeenCalled();
    });

    it("stays with the first finger when a second one comes and goes", () => {
      const { handle, onMove, onHoldChange } = renderHandle();

      fireEvent.pointerDown(handle, {
        pointerId: 1,
        clientX: 100,
        clientY: 100,
      });
      fireEvent.pointerDown(handle, {
        pointerId: 2,
        clientX: 120,
        clientY: 100,
      });
      fireEvent.pointerUp(handle, { pointerId: 2 });
      fireEvent.lostPointerCapture(handle, { pointerId: 2 });
      expect(onHoldChange.mock.calls).toEqual([[true]]);

      fireEvent.pointerMove(handle, {
        pointerId: 1,
        clientX: 150,
        clientY: 100,
      });
      expect(onMove).toHaveBeenLastCalledWith({ x: 0.5, y: 0 });

      fireEvent.pointerUp(handle, { pointerId: 1 });
      expect(onHoldChange.mock.calls).toEqual([[true], [false]]);
    });
  });

  describe("when a place on the map is pressed", () => {
    it("sends the point there and gives the handle the focus", () => {
      const { handle, onMove } = renderHandle();

      fireEvent.click(screen.getByTestId("point-map"), {
        clientX: 150,
        clientY: 50,
      });

      expect(onMove).toHaveBeenCalledExactlyOnceWith({ x: 0.5, y: 0.5 });
      expect(handle).toHaveFocus();
    });

    it("does nothing where the handle itself was pressed", () => {
      const { handle, onMove } = renderHandle();

      fireEvent.click(handle, { clientX: 150, clientY: 50 });

      expect(onMove).not.toHaveBeenCalled();
    });
  });
});
