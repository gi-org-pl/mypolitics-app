import { describe, expect, it } from "vitest";

import { getSiteMeta } from "@/utils/document/getSiteMeta";

import { getLegalDocument } from "./getLegalDocument";
import { getLegalPageMeta } from "./getLegalPageMeta";

const MATCHES = [{ meta: getSiteMeta() }, { meta: [] }];

describe("getLegalPageMeta()", () => {
  describe.each([
    ["terms", "https://mypolitics.pl/terms"],
    ["privacy", "https://mypolitics.pl/privacy"],
    ["gdpr", "https://mypolitics.pl/gdpr"],
  ] as const)("given the %s page", (kind, url) => {
    const meta = getLegalPageMeta(kind, MATCHES);
    const { title, description } = getLegalDocument(kind);

    it("has the organisation, the page and the trail from home as structured data", () => {
      const blocks = meta
        .filter((tag) => "script:ld+json" in tag)
        .map(
          (tag) =>
            (tag as { "script:ld+json": Record<string, unknown> })[
              "script:ld+json"
            ],
        );

      expect(blocks.map((block) => block["@type"])).toEqual([
        "Organization",
        "WebPage",
        "BreadcrumbList",
      ]);
      expect(blocks[1]).toMatchObject({ url, name: title, description });
    });

    it("titles the page with the document, then the site", () => {
      expect(meta.filter((tag) => "title" in tag)).toEqual([
        { title: `${title} | myPolitics` },
      ]);
    });

    it("has the description of the document and its own canonical address", () => {
      expect(meta).toEqual(
        expect.arrayContaining([
          { name: "description", content: description },
          { tagName: "link", rel: "canonical", href: url },
          { property: "og:url", content: url },
        ]),
      );
    });

    it("replaces the title of the site's link preview, once", () => {
      expect(
        meta.filter((tag) => "property" in tag && tag.property === "og:title"),
      ).toEqual([{ property: "og:title", content: title }]);
    });

    it("lets search engines index the page", () => {
      expect(
        meta.filter((tag) => "name" in tag && tag.name === "robots"),
      ).toEqual([{ name: "robots", content: "index, follow" }]);
    });
  });
});
