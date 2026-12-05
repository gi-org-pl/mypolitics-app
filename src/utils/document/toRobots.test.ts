import { afterEach, describe, expect, it, vi } from "vitest";

import { toRobots } from "./toRobots";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("toRobots()", () => {
  describe("given a build that may be indexed", () => {
    it("lets a page that may be indexed be indexed", () => {
      expect(toRobots(false)).toBe("index, follow");
    });

    it("keeps a page that may not out of the index", () => {
      expect(toRobots(true)).toBe("noindex");
    });
  });

  describe("given a build kept out of search engines (VITE_NOINDEX)", () => {
    it("keeps every page out and its links unfollowed", async () => {
      vi.stubEnv("VITE_NOINDEX", "true");
      vi.resetModules();
      const { toRobots: toDevRobots } = await import("./toRobots");

      expect(toDevRobots(false)).toBe("noindex, nofollow");
      expect(toDevRobots(true)).toBe("noindex, nofollow");
    });
  });
});
