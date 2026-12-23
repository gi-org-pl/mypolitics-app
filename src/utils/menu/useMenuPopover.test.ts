import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useMenuPopover } from "./useMenuPopover";

const createMenu = () => {
  const menu = document.createElement("div");

  menu.innerHTML =
    '<button role="menuitemradio">A</button><button role="menuitemradio">B</button>';
  document.body.append(menu);

  return menu;
};

describe("useMenuPopover()", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  describe("when toggled", () => {
    it("opens and closes", () => {
      const { result } = renderHook(useMenuPopover);

      act(() => result.current.toggle());
      expect(result.current.isOpen).toBe(true);

      act(() => result.current.toggle());
      expect(result.current.isOpen).toBe(false);
    });
  });

  describe("when opened from elsewhere", () => {
    it("opens, and stays open when opened again", () => {
      const { result } = renderHook(useMenuPopover);

      act(() => result.current.open());
      act(() => result.current.open());

      expect(result.current.isOpen).toBe(true);
    });
  });

  describe("when Escape is pressed while closed", () => {
    it("stays closed and leaves the key to what is around it", () => {
      const { result } = renderHook(useMenuPopover);
      const stopPropagation = vi.fn();

      act(() =>
        result.current.onKeyDown({ key: "Escape", stopPropagation } as never),
      );

      expect(result.current.isOpen).toBe(false);
      expect(stopPropagation).not.toHaveBeenCalled();
    });
  });

  describe("when Escape is pressed while open", () => {
    it("closes only the menu", () => {
      const { result } = renderHook(useMenuPopover);
      const stopPropagation = vi.fn();

      act(() => result.current.toggle());
      act(() =>
        result.current.onKeyDown({ key: "Escape", stopPropagation } as never),
      );

      expect(result.current.isOpen).toBe(false);
      expect(stopPropagation).toHaveBeenCalled();
    });
  });

  describe("when an arrow key is pressed while open", () => {
    it("moves the focus to the next item and keeps the page from scrolling", () => {
      const { result } = renderHook(useMenuPopover);
      const menu = createMenu();
      const preventDefault = vi.fn();

      result.current.menuRef.current = menu as HTMLDivElement;
      act(() => result.current.toggle());
      act(() =>
        result.current.onKeyDown({ key: "ArrowDown", preventDefault } as never),
      );

      expect(document.activeElement?.textContent).toBe("A");
      expect(preventDefault).toHaveBeenCalled();
    });
  });

  describe("when another key is pressed while open", () => {
    it("leaves the key to the page", () => {
      const { result } = renderHook(useMenuPopover);
      const preventDefault = vi.fn();

      act(() => result.current.toggle());
      act(() =>
        result.current.onKeyDown({ key: "Tab", preventDefault } as never),
      );

      expect(preventDefault).not.toHaveBeenCalled();
      expect(result.current.isOpen).toBe(true);
    });
  });
});
