import { describe, expect, it } from "vitest";

import { PLACEHOLDER_COLORS, PLACEHOLDER_ORIENTATIONS } from "./illustration";

describe("PLACEHOLDER_ORIENTATIONS", () => {
  it("has one orientation per colour, with no name and no image", () => {
    for (const [name, color] of Object.entries(PLACEHOLDER_COLORS)) {
      expect(
        PLACEHOLDER_ORIENTATIONS[name as keyof typeof PLACEHOLDER_COLORS],
      ).toEqual({ id: `illustration-${name}`, type: "other", color });
    }
  });
});
