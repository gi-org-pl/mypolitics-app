import { describe, expect, it } from "vitest";

import { toBreadcrumbJsonLd } from "./toBreadcrumbJsonLd";

describe("toBreadcrumbJsonLd()", () => {
  describe("given the steps from home to a page", () => {
    it("lists them in order, numbered from one, by absolute address", () => {
      expect(
        toBreadcrumbJsonLd([
          { name: "myPolitics", path: "/" },
          { name: "Regulamin serwisu", path: "/terms" },
        ]),
      ).toEqual({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "myPolitics",
            item: "https://mypolitics.pl/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Regulamin serwisu",
            item: "https://mypolitics.pl/terms",
          },
        ],
      });
    });
  });
});
