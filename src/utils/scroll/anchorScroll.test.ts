import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { anchorScroll } from "./anchorScroll";

const placeAt = (element: Element, top: number) => {
  element.getBoundingClientRect = () => ({ top }) as DOMRect;
};

describe("anchorScroll()", () => {
  let scrollBy: ReturnType<typeof vi.fn>;
  let from: HTMLElement;

  beforeEach(() => {
    scrollBy = vi.fn();
    vi.stubGlobal("scrollBy", scrollBy);
    from = document.createElement("button");
    document.body.append(from);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.replaceChildren();
  });

  describe("given the control lands lower in the window - a list unfolded above it", () => {
    it("does not scroll", () => {
      placeAt(from, 900);

      anchorScroll({ from, top: 500 }, 300)();

      expect(scrollBy).not.toHaveBeenCalled();
    });
  });

  describe("given the control lands higher but still in the window", () => {
    it("does not scroll: what did not change stays where it is", () => {
      placeAt(from, 50);

      anchorScroll({ from, top: 500 }, 300)();

      expect(scrollBy).not.toHaveBeenCalled();
    });
  });

  describe("given the control would land above the window - a long list folded", () => {
    it("scrolls so that it stays where it was", () => {
      placeAt(from, -2500);

      const stop = anchorScroll({ from, top: 500 }, 300);

      expect(scrollBy).toHaveBeenCalledWith({
        top: -3000,
        behavior: "instant",
      });
      stop();
    });
  });

  describe("given the control went away with the change", () => {
    it("holds what stands for it instead", () => {
      const target = document.createElement("button");

      document.body.append(target);
      from.remove();
      placeAt(target, -100);

      const stop = anchorScroll(
        { from, top: 500, getTarget: () => target },
        300,
      );

      expect(scrollBy).toHaveBeenCalledWith({ top: -600, behavior: "instant" });
      stop();
    });

    it("does nothing when nothing stands for it", () => {
      from.remove();

      anchorScroll({ from, top: 500, getTarget: () => null }, 300)();

      expect(scrollBy).not.toHaveBeenCalled();
    });
  });

  describe("given a control in a box that scrolls", () => {
    it("measures against the top of that box", () => {
      const box = document.createElement("div");

      box.style.overflowY = "auto";
      Object.defineProperty(box, "scrollHeight", { value: 2000 });
      Object.defineProperty(box, "clientHeight", { value: 500 });
      box.scrollBy = vi.fn();
      box.append(from);
      document.body.append(box);
      placeAt(box, 200);
      placeAt(from, 150);

      const stop = anchorScroll({ from, top: 400 }, 300);

      expect(box.scrollBy).toHaveBeenCalledWith({
        top: -250,
        behavior: "instant",
      });
      stop();
    });
  });
});
