import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useGalleryScroll } from "./useGalleryScroll";

// A row 400 px wide whose content is 1000 px wide.
const createRow = (scrollWidth = 1000) => {
  const row = document.createElement("div");

  Object.defineProperty(row, "clientWidth", { value: 400 });
  Object.defineProperty(row, "scrollWidth", { value: scrollWidth });
  row.scrollBy = vi.fn();

  return row;
};

// Renders the hook and hands it the row, as the row's ref would.
const renderWithRow = (row: HTMLElement) => {
  const view = renderHook(() => useGalleryScroll());

  act(() => view.result.current.rowRef(row));

  return view;
};

describe("useGalleryScroll()", () => {
  describe("given a row at its start that overflows", () => {
    it("can go forward and not back", () => {
      const { result } = renderWithRow(createRow());

      expect(result.current.canGoBack).toBe(false);
      expect(result.current.canGoForward).toBe(true);
    });
  });

  describe("when the row scrolls", () => {
    it("follows where it can go", () => {
      const row = createRow();
      const { result } = renderWithRow(row);

      act(() => {
        row.scrollLeft = 600;
        row.dispatchEvent(new Event("scroll"));
      });

      expect(result.current.canGoBack).toBe(true);
      expect(result.current.canGoForward).toBe(false);
    });
  });

  describe("given a row that does not overflow", () => {
    it("can go nowhere", () => {
      const { result } = renderWithRow(createRow(400));

      expect(result.current).toMatchObject({
        canGoBack: false,
        canGoForward: false,
      });
    });
  });

  describe("when a button is pressed", () => {
    it("scrolls by most of the visible width, back or forward", () => {
      const row = createRow();
      const { result } = renderWithRow(row);

      result.current.goForward();
      result.current.goBack();

      expect(row.scrollBy).toHaveBeenNthCalledWith(1, { left: 320 });
      expect(row.scrollBy).toHaveBeenNthCalledWith(2, { left: -320 });
    });
  });

  describe("before the row is there", () => {
    it("can go nowhere and does nothing on a press, then follows the row once it comes", () => {
      const { result } = renderHook(() => useGalleryScroll());

      expect(() => result.current.goForward()).not.toThrow();
      expect(result.current.canGoForward).toBe(false);

      act(() => result.current.rowRef(createRow()));

      expect(result.current.canGoForward).toBe(true);
    });
  });
});
