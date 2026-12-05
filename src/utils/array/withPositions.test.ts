import { describe, expect, it } from "vitest";

import { withPositions } from "./withPositions";

describe("withPositions()", () => {
  describe("given items in any order of positions", () => {
    it("numbers them 0, 1, 2 in the order given", () => {
      expect(withPositions([{ position: 4 }, { position: 1 }])).toEqual([
        { position: 0 },
        { position: 1 },
      ]);
    });
  });
});
