import { describe, expect, it } from "vitest";

import { getAxisEndTargetId } from "./getAxisEndTargetId";
import { readAxisEndTargetId } from "./readAxisEndTargetId";

describe("readAxisEndTargetId()", () => {
  describe("given the name of an axis end", () => {
    it("reads the axis and the end back", () => {
      expect(readAxisEndTargetId(getAxisEndTargetId("power", "end"))).toEqual({
        axisId: "power",
        side: "end",
      });
    });
  });

  describe.each([
    ["an answer's slot", "answer:q1:a1"],
    ["an unknown end", "axis:power:middle"],
    ["no axis", "axis::start"],
    ["more parts", "axis:power:start:x"],
  ])("given %s", (_, targetId) => {
    it("reads nothing", () => {
      expect(readAxisEndTargetId(targetId)).toBeNull();
    });
  });
});
