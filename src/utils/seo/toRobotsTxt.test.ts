import { describe, expect, it } from "vitest";

import { AI_CRAWLERS } from "@/constants/seo";

import { toRobotsTxt } from "./toRobotsTxt";

const SITEMAP_URL = "https://mypolitics.pl/sitemap.xml";

describe("toRobotsTxt()", () => {
  describe("given a build that search engines may index", () => {
    const robots = toRobotsTxt(false, SITEMAP_URL);

    it("allows every crawler everywhere and names the sitemap", () => {
      expect(robots.startsWith("User-agent: *\nAllow: /\n")).toBe(true);
      expect(
        robots.endsWith("Sitemap: https://mypolitics.pl/sitemap.xml\n"),
      ).toBe(true);
    });

    it("does not disallow the results, whose noindex has to be read", () => {
      expect(robots).not.toContain("Disallow");
    });

    it("names each crawler of language models, with the same rule", () => {
      for (const crawler of AI_CRAWLERS) {
        expect(robots).toContain(`User-agent: ${crawler}\n`);
      }
      expect(robots).toContain(`User-agent: ${AI_CRAWLERS.at(-1)}\nAllow: /\n`);
    });
  });

  describe("given a build kept out of search engines", () => {
    it("disallows everything for every crawler and names no sitemap", () => {
      expect(toRobotsTxt(true, SITEMAP_URL)).toBe(
        "User-agent: *\nDisallow: /\n",
      );
    });
  });
});
