import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { isNoIndexBuild } from "./isNoIndexBuild";
import { toRobotsTxt } from "./toRobotsTxt";

// Production must always be indexed (owner, 2026-12-05: only the dev site is
// kept out, "na prodzie wszystko powinno być indeksowane"). The switch that
// keeps a build out of search engines, VITE_NOINDEX, is off unless a build
// sets it, and the only place that sets it is the deployment of the dev site.
// These tests read the repository itself, so that a second place that turns
// it on fails here.

const ROOT = process.cwd();
const WORKFLOWS = path.join(ROOT, ".github/workflows");

const readText = (file: string) => readFileSync(file, "utf8");

describe("the switch that keeps a build out of search engines", () => {
  describe("given a build that does not set it, as production", () => {
    it("is off", () => {
      expect(isNoIndexBuild(undefined)).toBe(false);
      expect(isNoIndexBuild("")).toBe(false);
    });

    it("writes a robots.txt that allows every crawler everywhere", () => {
      const robots = toRobotsTxt(
        isNoIndexBuild(undefined),
        "https://mypolitics.pl/sitemap.xml",
      );

      expect(robots.startsWith("User-agent: *\nAllow: /\n")).toBe(true);
      expect(robots).not.toContain("Disallow: /\n");
    });
  });

  describe("given the workflows of the repository", () => {
    it("is set by the deployment of the dev site, and by no other workflow", () => {
      const setters = readdirSync(WORKFLOWS).filter((file) =>
        /VITE_NOINDEX\s*:/.test(readText(path.join(WORKFLOWS, file))),
      );

      expect(setters).toEqual(["deploy-dev.yml"]);
    });

    it("is set by the dev deployment, which publishes to the dev site", () => {
      const workflow = readText(path.join(WORKFLOWS, "deploy-dev.yml"));

      expect(workflow).toMatch(/VITE_NOINDEX: "true"/);
      expect(workflow).toContain("dev.mypolitics.pl");
    });
  });

  describe("given the scripts and the committed settings of the repository", () => {
    it("is not set by a script of package.json", () => {
      expect(readText(path.join(ROOT, "package.json"))).not.toContain(
        "VITE_NOINDEX",
      );
    });

    it("is not set by a committed .env file", () => {
      // `.env*.local` files are each person's own and never committed.
      const envFiles = readdirSync(ROOT).filter(
        (file) => file.startsWith(".env") && !file.endsWith(".local"),
      );

      for (const file of envFiles) {
        expect(readText(path.join(ROOT, file))).not.toMatch(/VITE_NOINDEX/);
      }
    });
  });
});
