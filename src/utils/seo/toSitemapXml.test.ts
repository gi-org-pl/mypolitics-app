import { describe, expect, it } from "vitest";

import { toSitemapXml } from "./toSitemapXml";

const SITEMAP_NAMESPACE = "http://www.sitemaps.org/schemas/sitemap/0.9";

const parse = (xml: string) =>
  new DOMParser().parseFromString(xml, "application/xml");

describe("toSitemapXml()", () => {
  describe("given absolute addresses", () => {
    const xml = toSitemapXml([
      "https://mypolitics.pl/",
      "https://mypolitics.pl/terms",
    ]);

    it("is well-formed XML with the sitemap namespace", () => {
      const document = parse(xml);

      expect(document.querySelector("parsererror")).toBeNull();
      expect(document.documentElement.localName).toBe("urlset");
      expect(document.documentElement.namespaceURI).toBe(SITEMAP_NAMESPACE);
    });

    it("lists each address once, in order, as a url with its loc", () => {
      const locs = [...parse(xml).getElementsByTagName("loc")].map(
        (loc) => loc.textContent,
      );

      expect(locs).toEqual([
        "https://mypolitics.pl/",
        "https://mypolitics.pl/terms",
      ]);
    });

    it("declares the encoding", () => {
      expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(
        true,
      );
    });
  });

  describe("given an address with a character XML reserves", () => {
    it("escapes it", () => {
      expect(toSitemapXml(["https://mypolitics.pl/?a=1&b=2"])).toContain(
        "<loc>https://mypolitics.pl/?a=1&amp;b=2</loc>",
      );
    });
  });

  describe("given no address", () => {
    it("is an empty urlset", () => {
      const document = parse(toSitemapXml([]));

      expect(document.querySelector("parsererror")).toBeNull();
      expect(document.getElementsByTagName("url")).toHaveLength(0);
    });
  });
});
