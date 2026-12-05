import { describe, expect, it } from "vitest";

import { toPageMeta } from "./toPageMeta";

const INPUT = {
  title: "Regulamin serwisu",
  description: "Zasady korzystania z serwisu myPolitics.",
  path: "/terms",
};

const IMAGE = {
  url: "https://mypolitics.pl/share/mypolitics.png",
  type: "image/png",
  width: 1200,
  height: 630,
  alt: "Quiz myPolitics",
};

const findAll = (
  meta: ReturnType<typeof toPageMeta>,
  predicate: (tag: Record<string, unknown>) => boolean,
) => meta.filter((tag) => predicate(tag as Record<string, unknown>));

describe("toPageMeta()", () => {
  describe("given the title, description and address of a page", () => {
    it("titles the document with the page and then the site", () => {
      expect(toPageMeta(INPUT)).toContainEqual({
        title: "Regulamin serwisu | myPolitics",
      });
    });

    it("gives one absolute canonical address, the same as the preview's", () => {
      const meta = toPageMeta(INPUT);

      expect(findAll(meta, (tag) => tag.rel === "canonical")).toEqual([
        {
          tagName: "link",
          rel: "canonical",
          href: "https://mypolitics.pl/terms",
        },
      ]);
      expect(meta).toContainEqual({
        property: "og:url",
        content: "https://mypolitics.pl/terms",
      });
    });

    it("describes the page for search results and link previews", () => {
      expect(toPageMeta(INPUT)).toEqual(
        expect.arrayContaining([
          { name: "description", content: INPUT.description },
          { property: "og:title", content: "Regulamin serwisu" },
          { property: "og:description", content: INPUT.description },
          { name: "twitter:title", content: "Regulamin serwisu" },
          { name: "twitter:description", content: INPUT.description },
        ]),
      );
    });

    it("names no tag twice", () => {
      const keys = toPageMeta({ ...INPUT, image: IMAGE, noIndex: true }).map(
        (tag) => JSON.stringify(Object.entries(tag).slice(0, 2)[0]),
      );

      expect(new Set(keys).size).toBe(keys.length);
    });

    it("leaves the image to the site", () => {
      expect(
        findAll(toPageMeta(INPUT), (tag) => tag.property === "og:image"),
      ).toEqual([]);
    });

    it("says that it may be indexed, as the root says it may not", () => {
      expect(
        findAll(toPageMeta(INPUT), (tag) => tag.name === "robots"),
      ).toEqual([{ name: "robots", content: "index, follow" }]);
    });
  });

  describe("given a title that already names the site", () => {
    it("uses it as it is", () => {
      expect(
        toPageMeta({
          ...INPUT,
          title: "myPolitics - quizy polityczne",
          isTitleStandalone: true,
        }),
      ).toContainEqual({ title: "myPolitics - quizy polityczne" });
    });
  });

  describe("given a page with no address of its own", () => {
    it("gives no canonical address and no preview address", () => {
      const meta = toPageMeta({ ...INPUT, path: undefined });

      expect(findAll(meta, (tag) => tag.rel === "canonical")).toEqual([]);
      expect(findAll(meta, (tag) => tag.property === "og:url")).toEqual([]);
    });
  });

  describe("given an image of its own", () => {
    it("names it for Open Graph and for X", () => {
      expect(toPageMeta({ ...INPUT, image: IMAGE })).toEqual(
        expect.arrayContaining([
          { property: "og:image", content: IMAGE.url },
          { property: "og:image:alt", content: IMAGE.alt },
          { name: "twitter:image", content: IMAGE.url },
        ]),
      );
    });
  });

  describe("given a page that is not to be indexed", () => {
    it("asks search engines not to index it", () => {
      expect(
        findAll(
          toPageMeta({ ...INPUT, noIndex: true }),
          (tag) => tag.name === "robots",
        ),
      ).toEqual([{ name: "robots", content: "noindex" }]);
    });
  });
});

describe("toPageMeta() with structured data", () => {
  describe("given blocks of structured data", () => {
    it("adds each as its own JSON-LD block, in order", () => {
      const meta = toPageMeta({
        ...INPUT,
        structuredData: [{ "@type": "Organization" }, { "@type": "WebPage" }],
      });

      expect(meta.filter((tag) => "script:ld+json" in tag)).toEqual([
        { "script:ld+json": { "@type": "Organization" } },
        { "script:ld+json": { "@type": "WebPage" } },
      ]);
    });
  });

  describe("given none", () => {
    it("adds no JSON-LD block", () => {
      expect(
        toPageMeta(INPUT).filter((tag) => "script:ld+json" in tag),
      ).toEqual([]);
    });
  });
});
