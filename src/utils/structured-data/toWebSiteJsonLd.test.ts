import { describe, expect, it } from "vitest";

import { toWebSiteJsonLd } from "./toWebSiteJsonLd";

describe("toWebSiteJsonLd()", () => {
  describe("given the site", () => {
    const jsonLd = toWebSiteJsonLd();

    it("names it myPolitics at its address, in Polish, published by the organisation", () => {
      expect(jsonLd).toEqual({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://mypolitics.pl/#website",
        name: "myPolitics",
        url: "https://mypolitics.pl/",
        inLanguage: "pl",
        publisher: { "@id": "https://gi.org.pl/#organization" },
      });
    });

    it("offers no search, which the site does not have", () => {
      expect(jsonLd).not.toHaveProperty("potentialAction");
    });
  });
});
