import { render, renderHook } from "@testing-library/react";
import type { CSSProperties } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BOTTOM_BAR_SPACE_PROPERTY } from "@/constants/layout";

import { useBottomBarSpace } from "./useBottomBarSpace";

const Bar = ({ position }: { position: CSSProperties["position"] }) => {
  const ref = useBottomBarSpace();

  return <div ref={ref} style={{ position }} />;
};

const space = () =>
  document.documentElement.style.getPropertyValue(BOTTOM_BAR_SPACE_PROPERTY);

describe("useBottomBarSpace()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  describe("given a bar fixed to the bottom", () => {
    it("keeps its height of room, follows its size and gives the room back when it goes", () => {
      let resize = () => {};
      const observe = vi.fn();
      const disconnect = vi.fn();

      vi.stubGlobal(
        "ResizeObserver",
        class {
          constructor(callback: () => void) {
            resize = callback;
          }
          observe = observe;
          disconnect = disconnect;
        },
      );
      const height = vi
        .spyOn(HTMLElement.prototype, "offsetHeight", "get")
        .mockReturnValue(76);

      const { unmount } = render(<Bar position="fixed" />);

      expect(space()).toBe("76px");
      expect(observe).toHaveBeenCalledTimes(1);

      height.mockReturnValue(96);
      resize();
      expect(space()).toBe("96px");

      unmount();
      expect(space()).toBe("");
      expect(disconnect).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a bar that is not fixed", () => {
    it("keeps no room", () => {
      render(<Bar position="relative" />);

      expect(space()).toBe("0px");
    });
  });

  describe("given no element", () => {
    it("does nothing", () => {
      const { result } = renderHook(useBottomBarSpace);

      expect(result.current(null)).toBeUndefined();
    });
  });

  describe("given no ResizeObserver", () => {
    it("measures again when the window is resized", () => {
      vi.stubGlobal("ResizeObserver", undefined);
      const height = vi
        .spyOn(HTMLElement.prototype, "offsetHeight", "get")
        .mockReturnValue(70);

      render(<Bar position="fixed" />);
      height.mockReturnValue(80);
      window.dispatchEvent(new Event("resize"));

      expect(space()).toBe("80px");
    });
  });
});
