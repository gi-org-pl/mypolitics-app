import { describe, expect, it } from "vitest";

import { getQuizPageMeta } from "./getQuizPageMeta";
import { getSiteMeta } from "./getSiteMeta";

const MATCHES = [{ meta: getSiteMeta() }, { meta: [] }];
const PAGE = {
  slug: "filozoficzny",
  name: "Nazwa z API",
  description: "Opis z API.",
};
const IMAGE_URL = "https://mypolitics.pl/quizzes/filozoficzny/share.png";

type Meta = ReturnType<typeof getQuizPageMeta>;

const canonicalOf = (meta: Meta) =>
  meta.filter((tag) => "rel" in tag && tag.rel === "canonical");

const blocksOf = (meta: Meta) =>
  meta.flatMap((tag) =>
    "script:ld+json" in tag ? [tag["script:ld+json"]] : [],
  );

describe("getQuizPageMeta()", () => {
  describe("given a quiz the build read from the API's list", () => {
    const meta = getQuizPageMeta(MATCHES, PAGE);

    it("gives what the list says, and lets search engines index it", () => {
      expect(meta).toEqual(
        expect.arrayContaining([
          { title: "Nazwa z API | myPolitics" },
          { name: "description", content: "Opis z API." },
        ]),
      );
      expect(
        meta.filter((tag) => "name" in tag && tag.name === "robots"),
      ).toEqual([{ name: "robots", content: "index, follow" }]);
    });

    it("gives the address of the quiz as its one canonical address", () => {
      expect(canonicalOf(meta)).toEqual([
        {
          tagName: "link",
          rel: "canonical",
          href: "https://mypolitics.pl/quizzes/filozoficzny",
        },
      ]);
    });

    it("has the quiz's own share image, by its absolute address, type, size and text", () => {
      expect(meta).toEqual(
        expect.arrayContaining([
          { property: "og:image", content: IMAGE_URL },
          { property: "og:image:type", content: "image/png" },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
          {
            property: "og:image:alt",
            content: "Nazwa z API - quiz myPolitics",
          },
          { name: "twitter:image", content: IMAGE_URL },
        ]),
      );
    });

    it("names each image tag once, replacing the image of the site", () => {
      expect(
        meta.filter((tag) => "property" in tag && tag.property === "og:image"),
      ).toHaveLength(1);
    });

    it("has the organisation and a web page about the quiz in structured data", () => {
      expect(blocksOf(meta)).toEqual([
        expect.objectContaining({ "@type": "Organization" }),
        expect.objectContaining({
          "@type": "WebPage",
          url: "https://mypolitics.pl/quizzes/filozoficzny",
          name: "Nazwa z API",
          about: expect.objectContaining({
            "@type": "Quiz",
            name: "Nazwa z API",
            inLanguage: "pl",
          }),
        }),
      ]);
    });
  });

  describe("given an address the build read no quiz for", () => {
    const meta = getQuizPageMeta(MATCHES, null);

    it("keeps the head of the site without its robots tag, for the page to complete", () => {
      expect(meta).toEqual(
        MATCHES[0].meta.filter(
          (tag) => !("name" in tag && tag.name === "robots"),
        ),
      );
      expect(meta).not.toContainEqual(
        expect.objectContaining({ name: "robots" }),
      );
    });

    it("gives no canonical address and no structured data", () => {
      expect(canonicalOf(meta)).toEqual([]);
      expect(blocksOf(meta)).toEqual([]);
    });
  });
});
