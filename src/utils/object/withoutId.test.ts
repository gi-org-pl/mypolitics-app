import { describe, expect, it } from "vitest";

import { withoutId } from "./withoutId";

describe("withoutId()", () => {
  describe("given an item with an id", () => {
    it("returns its other fields and leaves the item as it is", () => {
      const item = { id: "c1", name: { pl: "Gospodarka" }, weight: 2 };

      expect(withoutId(item)).toEqual({
        name: { pl: "Gospodarka" },
        weight: 2,
      });
      expect(item.id).toBe("c1");
    });
  });
});
