import { describe, expect, it } from "vitest";

import { toRobotsTxt } from "./toRobotsTxt";

const SITEMAP_URL = "https://mypolitics.pl/sitemap.xml";

describe("toRobotsTxt()", () => {
  describe("given a build that search engines may index", () => {
    it("allows every crawler everywhere and names the sitemap", () => {
      expect(toRobotsTxt(false, SITEMAP_URL)).toBe(
        "User-agent: *\nAllow: /\n\nSitemap: https://mypolitics.pl/sitemap.xml\n",
      );
    });

    it("does not disallow the results, whose noindex has to be read", () => {
      expect(toRobotsTxt(false, SITEMAP_URL)).not.toContain("Disallow");
    });
  });

  describe("given a build kept out of search engines", () => {
    it("disallows everything and names no sitemap", () => {
      expect(toRobotsTxt(true, SITEMAP_URL)).toBe(
        "User-agent: *\nDisallow: /\n",
      );
    });
  });
});
