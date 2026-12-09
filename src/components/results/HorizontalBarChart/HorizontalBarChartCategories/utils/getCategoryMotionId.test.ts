import { describe, expect, it } from "vitest";

import { getCategoryMotionId } from "./getCategoryMotionId";

describe("getCategoryMotionId()", () => {
  describe("given the key of a category", () => {
    it("is the id its heading carries in both views", () => {
      expect(getCategoryMotionId("economy")).toBe("category-economy");
    });
  });
});
