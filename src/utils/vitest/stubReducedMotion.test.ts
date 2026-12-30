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

  describe("when the setting changes", () => {
    it("answers with the new one and tells those who follow it", () => {
      const change = stubReducedMotion(false);
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      const follower = vi.fn();

      query.addEventListener("change", follower);
      change(true);
      expect(query.matches).toBe(true);
      expect(follower).toHaveBeenCalledOnce();

      query.removeEventListener("change", follower);
      change(false);
      expect(follower).toHaveBeenCalledOnce();
    });
  });
});
