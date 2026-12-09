import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useOpenRows } from "./useOpenRows";

const holdScroll = vi.hoisted(() => vi.fn());

vi.mock("@/utils/scroll/useScrollAnchor", () => ({
  useScrollAnchor: () => holdScroll,
}));

describe("useOpenRows()", () => {
  it("starts closed, with an id for the rows", () => {
    const { result } = renderHook(() => useOpenRows());

    expect(result.current.isOpen).toBe(false);
    expect(result.current.rowsId).not.toBe("");
  });

  describe("when toggled", () => {
    it("opens, then closes again", () => {
      const { result } = renderHook(() => useOpenRows());

      act(() => result.current.toggle());

      expect(result.current.isOpen).toBe(true);

      act(() => result.current.toggle());

      expect(result.current.isOpen).toBe(false);
    });

    it("keeps the same id", () => {
      const { result } = renderHook(() => useOpenRows());
      const { rowsId } = result.current;

      act(() => result.current.toggle());

      expect(result.current.rowsId).toBe(rowsId);
    });
  });

  describe("when toggled with its control on the page", () => {
    it("holds the scroll on the control before the rows change", () => {
      const { result } = renderHook(() => useOpenRows());
      const control = document.createElement("button");

      result.current.controlRef.current = control;
      holdScroll.mockClear();
      act(() => result.current.toggle());

      expect(holdScroll).toHaveBeenCalledWith(control);
    });
  });
});
