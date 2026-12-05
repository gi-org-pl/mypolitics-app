import { describe, expect, it } from "vitest";

import { toPageMeta } from "./toPageMeta";

const INPUT = {
  title: "Regulamin serwisu",
  description: "Zasady korzystania z serwisu myPolitics.",
  path: "/terms",
};

describe("toPageMeta()", () => {
  describe("given the title, description and address of a page", () => {
    it("titles the document with the page and then the site", () => {
      expect(toPageMeta(INPUT)).toContainEqual({
        title: "Regulamin serwisu | myPolitics",
      });
    });

    it("gives one absolute canonical address, the same as the preview's", () => {
      const meta = toPageMeta(INPUT);

      expect(
        meta.filter((tag) => "rel" in tag && tag.rel === "canonical"),
      ).toEqual([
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
  });
});
