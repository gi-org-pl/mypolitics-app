import { describe, expect, it } from "vitest";

import { toOrganizationJsonLd } from "./toOrganizationJsonLd";

describe("toOrganizationJsonLd()", () => {
  describe("given the organisation behind the site", () => {
    const jsonLd = toOrganizationJsonLd();

    it("names the foundation, its address and its logo by an absolute address", () => {
      expect(jsonLd).toMatchObject({
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://gi.org.pl/#organization",
        name: "Fundacja Generacja Innowacja",
        url: "https://gi.org.pl",
        logo: "https://mypolitics.pl/logo-generacja-innowacja.svg",
      });
    });

    it("names the profiles the footer links to, and nothing invented", () => {
      expect(jsonLd.sameAs).toContain("https://x.com/myPolitics__");
      expect(jsonLd.sameAs).toHaveLength(7);
      expect(Object.keys(jsonLd).sort()).toEqual(
        ["@context", "@id", "@type", "logo", "name", "sameAs", "url"].sort(),
      );
    });

    it("is valid JSON", () => {
      expect(JSON.parse(JSON.stringify(jsonLd))).toEqual(jsonLd);
    });
  });
});
