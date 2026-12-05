import { afterEach, describe, expect, it, vi } from "vitest";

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
  describe("given the root route, the head of the empty shell of the app", () => {
    const meta = getSiteMeta();

    it("describes a result, by the quiz and never by the result", () => {
      expect(meta).toEqual(
        expect.arrayContaining([
          { title: "Mój wynik w quizie myPolitics" },
          { property: "og:title", content: "Mój wynik w quizie myPolitics" },
          expect.objectContaining({ name: "description" }),
        ]),
      );
    });

    it("may be indexed, as results may, and has no canonical address", () => {
      expect(meta).toContainEqual({ name: "robots", content: "index, follow" });
      expect(meta.some((tag) => "rel" in tag)).toBe(false);
    });

    it("gives the kind and the language of the preview, and the large card on X", () => {
      expect(meta).toEqual(
        expect.arrayContaining([
          { property: "og:type", content: "website" },
          { property: "og:locale", content: "pl_PL" },
          { name: "twitter:card", content: "summary_large_image" },
        ]),
      );
    });

    it("gives the image of the site by its absolute address, size and text", () => {
      expect(meta).toEqual(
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

    it("names every tag once", () => {
      const keys = meta.map((tag) =>
        JSON.stringify(Object.entries(tag).slice(0, 1)),
      );

      expect(new Set(keys).size).toBe(keys.length);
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
    it("asks not to be indexed nor followed", async () => {
      const getDevSiteMeta = await importWithEnv({ VITE_NOINDEX: "true" });

      expect(
        getDevSiteMeta().filter(
          (tag) => "name" in tag && tag.name === "robots",
        ),
      ).toEqual([{ name: "robots", content: "noindex, nofollow" }]);
    });
  });
});
