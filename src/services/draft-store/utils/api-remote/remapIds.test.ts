import { describe, expect, it } from "vitest";

import { remapIds } from "./remapIds";

describe("remapIds()", () => {
  const ids = { a: "A", b: "B" };

  describe("given a string", () => {
    it("replaces an id and leaves other text", () => {
      expect(remapIds("a", ids)).toBe("A");
      expect(remapIds("c", ids)).toBe("c");
    });

    it("does not take an inherited property for an id", () => {
      expect(remapIds("toString", ids)).toBe("toString");
    });
  });

  describe("given nested values", () => {
    it("replaces ids at any depth, in arrays and objects", () => {
      expect(
        remapIds(
          { list: ["a", { deep: "b" }], keep: "z", n: 1, no: null },
          ids,
        ),
      ).toEqual({ list: ["A", { deep: "B" }], keep: "z", n: 1, no: null });
    });

    it("does not change the value it was given", () => {
      const value = { list: ["a"] };

      remapIds(value, ids);

      expect(value).toEqual({ list: ["a"] });
    });
  });

  describe("given a value that is not text or a structure", () => {
    it.each([1, true, null, undefined])("returns %j as it is", (value) => {
      expect(remapIds(value, ids)).toBe(value);
    });
  });
});
