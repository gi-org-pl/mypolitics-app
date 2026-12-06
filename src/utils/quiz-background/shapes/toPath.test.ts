import { describe, expect, it } from "vitest";

import { toPath } from "./toPath";

describe("toPath()", () => {
  describe("given path data and a paint", () => {
    it("returns a path element in that colour", () => {
      expect(toPath("M0 0 L10 10", { fill: "#aabbcc" })).toEqual({
        element: "path",
        attributes: { d: "M0 0 L10 10", fill: "#aabbcc" },
        color: "#aabbcc",
      });
    });
  });
});
