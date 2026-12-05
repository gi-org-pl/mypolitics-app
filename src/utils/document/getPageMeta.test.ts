import { describe, expect, it } from "vitest";

import { LOGIN_HEAD } from "@/constants/page-heads";

import { getPageMeta } from "./getPageMeta";
import { getSiteMeta } from "./getSiteMeta";

const HEAD = LOGIN_HEAD;

const MATCHES = [{ meta: getSiteMeta() }, { meta: [] }];

describe("getPageMeta()", () => {
  describe("given the texts and the address of a page", () => {
    const meta = getPageMeta({ head: HEAD, path: "/login" }, MATCHES);

    it("titles the page with its translated title and the site", () => {
      expect(meta).toContainEqual({ title: "Zaloguj się | myPolitics" });
      expect(meta.filter((tag) => "title" in tag)).toHaveLength(1);
    });

    it("describes it with its translated description", () => {
      expect(meta).toContainEqual({
        name: "description",
        content:
          "Zaloguj się do myPolitics lub załóż konto, w którym tworzysz własne quizy. Quizy rozwiążesz bez logowania.",
      });
    });

    it("keeps the tags of the site the page does not set", () => {
      expect(meta).toEqual(
        expect.arrayContaining([
          { property: "og:type", content: "website" },
          { property: "og:locale", content: "pl_PL" },
          { name: "twitter:card", content: "summary_large_image" },
        ]),
      );
    });

    it("replaces the title of the site in the preview", () => {
      expect(
        meta.filter((tag) => "property" in tag && tag.property === "og:title"),
      ).toEqual([{ property: "og:title", content: "Zaloguj się" }]);
    });
  });

  describe("given a page that is not to be indexed", () => {
    it("asks search engines not to index it", () => {
      expect(
        getPageMeta({ head: HEAD, path: "/login", noIndex: true }, MATCHES),
      ).toContainEqual({ name: "robots", content: "noindex" });
    });
  });
});
