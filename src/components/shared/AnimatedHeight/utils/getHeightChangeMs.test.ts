import { afterEach, describe, expect, it } from "vitest";

import {
  MOTION_AMBIENT_DURATION_MS,
  MOTION_DURATION_MS,
  MOTION_LONG_DURATION_MS,
  MOTION_MS_PER_PX,
  VALUE_DURATION_PROPERTY,
} from "@/constants/motion";

import { getHeightChangeMs } from "./getHeightChangeMs";

const createBox = (pace?: string) => {
  const box = document.createElement("div");

  if (pace) box.style.setProperty(VALUE_DURATION_PROPERTY, pace);
  document.body.append(box);

  return box;
};

describe("getHeightChangeMs()", () => {
  afterEach(() => document.body.replaceChildren());

  describe("given a short change", () => {
    it("takes about the time of a click", () => {
      expect(getHeightChangeMs(createBox(), 20)).toBe(
        MOTION_DURATION_MS + 20 * MOTION_MS_PER_PX,
      );
    });
  });

  describe("given a full description that opens by 285 px", () => {
    it("takes longer, by the distance", () => {
      expect(getHeightChangeMs(createBox(), 285)).toBe(414);
    });
  });

  describe("given a ranking that opens by 835 px", () => {
    it("takes no longer than MOTION_LONG_DURATION_MS", () => {
      expect(getHeightChangeMs(createBox(), 835)).toBe(MOTION_LONG_DURATION_MS);
    });
  });

  describe("given a box in a place with the slower ambient pace", () => {
    it("takes at least that pace, however short the change", () => {
      const box = createBox(".8s");

      expect(getHeightChangeMs(box, 10)).toBe(MOTION_AMBIENT_DURATION_MS);
      expect(getHeightChangeMs(box, 900)).toBe(MOTION_AMBIENT_DURATION_MS);
    });
  });
});
