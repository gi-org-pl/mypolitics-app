import { describe, expect, it } from "vitest";

import { toLineData } from "./toLineData";

describe("toLineData()", () => {
  describe("given points", () => {
    it("moves to the first and draws a line to each next one", () => {
      expect(
        toLineData([
          { x: 0, y: 0.04 },
          { x: 10.26, y: 5 },
          { x: 20, y: -1 },
        ]),
      ).toBe("M0 0 L10.3 5 L20 -1");
    });
  });
});
