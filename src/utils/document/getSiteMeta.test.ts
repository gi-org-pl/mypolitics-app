import { afterEach, describe, expect, it, vi } from "vitest";

import { SITE_NAME } from "@/constants/document";

import { getSiteMeta } from "./getSiteMeta";

// The switch is read once, when the constants are first imported: a build
// with another value is a fresh import of the module.
const importWithNoIndex = async (value: string) => {
  vi.stubEnv("VITE_NOINDEX", value);
  vi.resetModules();

  return (await import("./getSiteMeta")).getSiteMeta;
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("getSiteMeta()", () => {
  describe("given any page of a build that may be indexed", () => {
    it("titles the document and its link preview with the name of the site", () => {
      expect(getSiteMeta()).toEqual([
        { title: SITE_NAME },
        { property: "og:title", content: SITE_NAME },
      ]);
    });
  });

  describe("given a build kept out of search engines (VITE_NOINDEX)", () => {
    it("asks every page not to be indexed nor followed", async () => {
      const getDevSiteMeta = await importWithNoIndex("true");

      expect(getDevSiteMeta()).toEqual([
        { title: SITE_NAME },
        { property: "og:title", content: SITE_NAME },
        { name: "robots", content: "noindex, nofollow" },
      ]);
    });
  });

  describe("given the switch set to false", () => {
    it("adds no robots tag", async () => {
      const getProductionMeta = await importWithNoIndex("false");

      expect(getProductionMeta()).not.toContainEqual(
        expect.objectContaining({ name: "robots" }),
      );
    });
  });
});
