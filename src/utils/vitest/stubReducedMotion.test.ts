import { afterEach, describe, expect, it, vi } from "vitest";

import { stubReducedMotion } from "./stubReducedMotion";

describe("stubReducedMotion()", () => {
  afterEach(() => vi.unstubAllGlobals());

  describe.each([true, false])("given %s", (matches) => {
    it("answers the query with it", () => {
      stubReducedMotion(matches);

      expect(
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      ).toBe(matches);
    });
  });
});
