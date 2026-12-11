import { afterEach, describe, expect, it } from "vitest";

import {
  MOTION_AMBIENT_DURATION_MS,
  MOTION_DURATION_MS,
  VALUE_DURATION_PROPERTY,
} from "@/constants/motion";

import { getValueDurationMs } from "./getValueDurationMs";

const createPart = (duration?: string) => {
  const element = document.createElement("div");

  if (duration !== undefined) {
    element.style.setProperty(VALUE_DURATION_PROPERTY, duration);
  }
  document.body.append(element);

  return element;
};

describe("getValueDurationMs()", () => {
  afterEach(() => document.body.replaceChildren());

  describe("given a part in a place that sets no pace", () => {
    it("takes MOTION_DURATION_MS", () => {
      expect(getValueDurationMs(createPart())).toBe(MOTION_DURATION_MS);
    });
  });

  describe("given a part in a place with the ambient pace", () => {
    it("takes the pace of the place, in milliseconds", () => {
      expect(
        getValueDurationMs(createPart(`${MOTION_AMBIENT_DURATION_MS}ms`)),
      ).toBe(MOTION_AMBIENT_DURATION_MS);
    });
  });

  describe("given a pace written in seconds", () => {
    it("turns it into milliseconds", () => {
      expect(getValueDurationMs(createPart("0.8s"))).toBe(800);
    });
  });

  describe("given a pace as a minifier writes it, with no leading zero", () => {
    it("reads it all the same", () => {
      expect(getValueDurationMs(createPart(".8s"))).toBe(800);
    });
  });

  describe("given a pace that cannot be read", () => {
    it("takes MOTION_DURATION_MS", () => {
      expect(getValueDurationMs(createPart("slow"))).toBe(MOTION_DURATION_MS);
    });
  });
});
