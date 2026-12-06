import { describe, expect, it } from "vitest";

import { toItemListJsonLd } from "./toItemListJsonLd";

describe("toItemListJsonLd()", () => {
  describe("given the pages of a list in their order", () => {
    it("lists them numbered from one, by name and absolute address", () => {
      expect(
        toItemListJsonLd("Wszystkie quizy", [
          { name: "Quiz Tożsamościowy", path: "/quizzes/mypolitics" },
          { name: "Polskie Lata 90.", path: "/quizzes/polskie-lata-90" },
        ]),
      ).toEqual({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Wszystkie quizy",
        numberOfItems: 2,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Quiz Tożsamościowy",
            url: "https://mypolitics.pl/quizzes/mypolitics",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Polskie Lata 90.",
            url: "https://mypolitics.pl/quizzes/polskie-lata-90",
          },
        ],
      });
    });
  });

  describe("given no pages", () => {
    it("is an empty list", () => {
      expect(toItemListJsonLd("Wszystkie quizy", [])).toMatchObject({
        numberOfItems: 0,
        itemListElement: [],
      });
    });
  });
});
