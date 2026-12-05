import { afterEach, describe, expect, it, vi } from "vitest";

import { SITE_NAME } from "@/constants/document";

import { getSiteMeta } from "./getSiteMeta";

// The values of the build are read once, when the constants are first
// imported: a build with other values is a fresh import of the module.
const importWithEnv = async (env: Record<string, string>) => {
  for (const [name, value] of Object.entries(env)) vi.stubEnv(name, value);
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
      expect(getSiteMeta()).toEqual(
        expect.arrayContaining([
          { title: SITE_NAME },
          { property: "og:title", content: SITE_NAME },
        ]),
      );
    });

    it("gives the kind and the language of the preview, and the large card on X", () => {
      expect(getSiteMeta()).toEqual(
        expect.arrayContaining([
          { property: "og:type", content: "website" },
          { property: "og:locale", content: "pl_PL" },
          { name: "twitter:card", content: "summary_large_image" },
        ]),
      );
    });

    it("gives the image of the site by its absolute address, size and text", () => {
      expect(getSiteMeta()).toEqual(
        expect.arrayContaining([
          {
            property: "og:image",
            content: "https://mypolitics.pl/og-image.png",
          },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
          { property: "og:image:alt", content: "Logo myPolitics" },
          {
            name: "twitter:image",
            content: "https://mypolitics.pl/og-image.png",
          },
        ]),
      );
    });

    it("asks nothing of search engines", () => {
      expect(getSiteMeta()).not.toContainEqual(
        expect.objectContaining({ name: "robots" }),
      );
    });
  });

  describe("given a build for another address (VITE_SITE_URL)", () => {
    it("names the image at that address", async () => {
      const getDevSiteMeta = await importWithEnv({
        VITE_SITE_URL: "https://dev.mypolitics.pl/",
      });

      expect(getDevSiteMeta()).toContainEqual({
        property: "og:image",
        content: "https://dev.mypolitics.pl/og-image.png",
      });
    });
  });

  describe("given a build kept out of search engines (VITE_NOINDEX)", () => {
    it("asks every page not to be indexed nor followed", async () => {
      const getDevSiteMeta = await importWithEnv({ VITE_NOINDEX: "true" });

      expect(getDevSiteMeta()).toContainEqual({
        name: "robots",
        content: "noindex, nofollow",
      });
    });
  });

  describe("given the switch set to false", () => {
    it("adds no robots tag", async () => {
      const getProductionMeta = await importWithEnv({ VITE_NOINDEX: "false" });

      expect(getProductionMeta()).not.toContainEqual(
        expect.objectContaining({ name: "robots" }),
      );
    });
  });
});
