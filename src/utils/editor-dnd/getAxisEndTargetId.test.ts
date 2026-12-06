import { describe, expect, it } from "vitest";

import { getAxisEndTargetId } from "./getAxisEndTargetId";

describe("getAxisEndTargetId()", () => {
  describe("given an axis and its end", () => {
    it("names the end's drop target", () => {
      expect(getAxisEndTargetId("a1", "start")).toBe("axis:a1:start");
      expect(getAxisEndTargetId("a1", "end")).toBe("axis:a1:end");
    });
  });
});
