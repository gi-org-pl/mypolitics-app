import { describe, expect, it } from "vitest";

import {
  FADE_IN_CLASS_NAME,
  FILL_CLASS_NAME,
  FILL_FROM_END_CLASS_NAME,
  FILL_FROM_START_CLASS_NAME,
  MOVE_CLASS_NAME,
  TURN_CLASS_NAME,
} from "./motion";

const MOVING = {
  FADE_IN_CLASS_NAME,
  FILL_CLASS_NAME,
  MOVE_CLASS_NAME,
  TURN_CLASS_NAME,
};

describe("motion", () => {
  describe.each(Object.entries(MOVING))("%s", (_, className) => {
    const classes = className.split(" ");

    it("moves over 300 ms, eased in and out", () => {
      expect(classes).toEqual(
        expect.arrayContaining(["duration-300", "ease-in-out"]),
      );
    });

    it("does not move at all under reduced motion", () => {
      expect(classes).toContain("motion-reduce:transition-none");
    });
  });

  describe("given content that appears", () => {
    it("fades it in from transparent", () => {
      expect(FADE_IN_CLASS_NAME.split(" ")).toEqual(
        expect.arrayContaining(["transition-opacity", "starting:opacity-0"]),
      );
      expect(MOVE_CLASS_NAME.split(" ")).toContain("starting:opacity-0");
    });
  });

  describe("given the fill of a bar", () => {
    it("moves its width, and uncovers it from its own end when it appears", () => {
      expect(FILL_CLASS_NAME).toContain("transition-[width,clip-path]");
      expect(FILL_FROM_START_CLASS_NAME).toBe(
        "starting:[clip-path:inset(0_100%_0_0)]",
      );
      expect(FILL_FROM_END_CLASS_NAME).toBe(
        "starting:[clip-path:inset(0_0_0_100%)]",
      );
    });
  });
});
