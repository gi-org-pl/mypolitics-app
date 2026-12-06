import { describe, expect, it } from "vitest";

import { AI_CRAWLERS } from "@/constants/seo";

import { toRobotsTxt } from "./toRobotsTxt";

const SITEMAP_URL = "https://mypolitics.pl/sitemap.xml";

// The lines of the group a crawler belongs to: from its User-agent line to
// the first empty line.
const groupOf = (robots: string, crawler: string) => {
  const lines = robots.split("\n");
  const start = lines.indexOf(`User-agent: ${crawler}`);
  const end = lines.indexOf("", start);

  return lines.slice(start, end).filter((line) => !line.startsWith("User"));
};

describe("toRobotsTxt()", () => {
  describe("given a build that search engines may index", () => {
    const robots = toRobotsTxt(false, SITEMAP_URL);

    it("allows every crawler everywhere and names the sitemap", () => {
      expect(robots.startsWith("User-agent: *\nAllow: /\n\n")).toBe(true);
      expect(
        robots.endsWith("Sitemap: https://mypolitics.pl/sitemap.xml\n"),
      ).toBe(true);
    });

    it("lets search engines read everything, results included", () => {
      expect(groupOf(robots, "*")).toEqual(["Allow: /"]);
    });

    it("names each crawler of language models in one group", () => {
      for (const crawler of [
        "GPTBot",
        "OAI-SearchBot",
        "ClaudeBot",
        "Claude-SearchBot",
        "PerplexityBot",
        "Google-Extended",
        "CCBot",
        "Applebot-Extended",
      ]) {
        expect(robots).toContain(`User-agent: ${crawler}\n`);
      }
    });

    it("keeps sign-in away from every crawler of language models, and lets them read results", () => {
      for (const crawler of AI_CRAWLERS) {
        expect(groupOf(robots, crawler)).toEqual([
          "Disallow: /sign-in",
          "Disallow: /login",
          "Disallow: /sign-up",
          "Disallow: /password-reset",
          "Disallow: /account/verify",
          "Allow: /",
        ]);
      }
      expect(robots).not.toContain("/results");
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
