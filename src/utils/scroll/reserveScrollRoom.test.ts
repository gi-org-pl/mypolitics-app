import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { reserveScrollRoom } from "./reserveScrollRoom";

const setWindow = (scrollY: number, innerHeight = 900) => {
  Object.defineProperty(window, "scrollY", {
    value: scrollY,
    configurable: true,
  });
  Object.defineProperty(window, "innerHeight", {
    value: innerHeight,
    configurable: true,
  });
};

const setContentBottom = (bottom: number) => {
  document.body.getBoundingClientRect = () =>
    ({ bottom: bottom - window.scrollY }) as DOMRect;
};

const getMinHeight = () => document.documentElement.style.minHeight;

describe("reserveScrollRoom()", () => {
  beforeEach(() => {
    setWindow(1500);
    setContentBottom(2400);
  });

  afterEach(() => {
    setWindow(0);
    setContentBottom(2400);
    window.dispatchEvent(new Event("scroll"));
    document.documentElement.style.minHeight = "";
  });

  describe("when a change is about to be made", () => {
    it("keeps the page as long as it is seen down to", () => {
      reserveScrollRoom();

      expect(getMinHeight()).toBe("2400px");
    });

    it("keeps the longest of two calls", () => {
      reserveScrollRoom();
      setWindow(1000);
      reserveScrollRoom();

      expect(getMinHeight()).toBe("2400px");
    });
  });

  describe("when the content got shorter and the visitor scrolls up", () => {
    it("shrinks the room with the bottom of the window", () => {
      reserveScrollRoom();
      setContentBottom(2000);
      setWindow(1300);
      window.dispatchEvent(new Event("scroll"));

      expect(getMinHeight()).toBe("2200px");
    });

    it("lets it go once the content reaches the bottom of the window", () => {
      reserveScrollRoom();
      setContentBottom(2000);
      setWindow(1000);
      window.dispatchEvent(new Event("scroll"));

      expect(getMinHeight()).toBe("");
    });
  });

  describe("when the visitor scrolls down to the end of the room", () => {
    it("keeps it as it is", () => {
      reserveScrollRoom();
      setContentBottom(2000);
      window.dispatchEvent(new Event("scroll"));

      expect(getMinHeight()).toBe("2400px");
    });
  });
});
