import { describe, expect, it } from "vitest";

import { toSortableId } from "./toSortableId";

describe("toSortableId()", () => {
  describe("given the same item id in two lists", () => {
    it("gives two different ids", () => {
      expect(toSortableId("axes", "1")).toBe("axes:1");
      expect(toSortableId("modules", "1")).not.toBe(toSortableId("axes", "1"));
    });
  });
});
