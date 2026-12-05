import { describe, expect, it } from "vitest";

import { toWebPageJsonLd } from "./toWebPageJsonLd";

const PAGE = {
  name: "Regulamin serwisu",
  description: "Zasady korzystania z serwisu myPolitics.",
  path: "/terms",
};

describe("toWebPageJsonLd()", () => {
  describe("given a page", () => {
    it("describes it by its name, description and absolute address, as part of the site", () => {
      expect(toWebPageJsonLd(PAGE)).toEqual({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": "https://mypolitics.pl/terms",
        url: "https://mypolitics.pl/terms",
        name: PAGE.name,
        description: PAGE.description,
        inLanguage: "pl",
        isPartOf: { "@id": "https://mypolitics.pl/#website" },
      });
    });
  });

  describe("given what the page is about", () => {
    it("adds it as `about`", () => {
      expect(
        toWebPageJsonLd(PAGE, { "@type": "Quiz", name: "Quiz" }),
      ).toMatchObject({
        about: { "@type": "Quiz", name: "Quiz" },
      });
    });
  });
});
