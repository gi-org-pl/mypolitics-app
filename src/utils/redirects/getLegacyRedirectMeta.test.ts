import { describe, expect, it } from "vitest";

import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { getLegalDocument } from "@/utils/legal/getLegalDocument";

import { getLegacyRedirectMeta } from "./getLegacyRedirectMeta";

const MATCHES = [{ meta: getSiteMeta() }, { meta: [] }];

const pick = (meta: ReturnType<typeof getLegacyRedirectMeta>, key: string) =>
  meta.filter((tag) => key in tag);

describe("getLegacyRedirectMeta()", () => {
  describe.each([
    ["/rules", "terms", "https://mypolitics.pl/terms"],
    ["/rules.pdf", "terms", "https://mypolitics.pl/terms"],
    ["/privacy.pdf", "privacy", "https://mypolitics.pl/privacy"],
    ["/gdpr.pdf", "gdpr", "https://mypolitics.pl/gdpr"],
  ] as const)("given the legacy address %s", (pathname, kind, url) => {
    const meta = getLegacyRedirectMeta(pathname, MATCHES);

    it("has the title of the page that replaced it, not the result's", () => {
      expect(pick(meta, "title")).toEqual([
        { title: `${getLegalDocument(kind).title} | myPolitics` },
      ]);
    });

    it("names that page as the canonical address", () => {
      expect(meta).toContainEqual({
        tagName: "link",
        rel: "canonical",
        href: url,
      });
    });
  });

  describe("given an address the map does not know", () => {
    it("has the not-found head and is not indexed", () => {
      const meta = getLegacyRedirectMeta("/nowhere", MATCHES);

      expect(pick(meta, "title")).toEqual([
        { title: "Nie znaleziono strony | myPolitics" },
      ]);
      expect(meta).toContainEqual({ name: "robots", content: "noindex" });
    });
  });
});
