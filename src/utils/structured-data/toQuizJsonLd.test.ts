import { describe, expect, it } from "vitest";

import { toQuizJsonLd } from "./toQuizJsonLd";

describe("toQuizJsonLd()", () => {
  describe("given the name and description of a quiz", () => {
    it("describes it as a quiz in Polish, published by the organisation, with the share image", () => {
      expect(
        toQuizJsonLd({ name: "Test poglądów", description: "Opis quizu." }),
      ).toEqual({
        "@type": "Quiz",
        name: "Test poglądów",
        description: "Opis quizu.",
        inLanguage: "pl",
        publisher: { "@id": "https://gi.org.pl/#organization" },
        image: "https://mypolitics.pl/og-image.png",
      });
    });
  });

  describe("given an image of its own", () => {
    it("names that image", () => {
      expect(
        toQuizJsonLd({
          name: "Quiz",
          description: "Opis.",
          imageUrl: "https://mypolitics.pl/share/quiz.png",
        }).image,
      ).toBe("https://mypolitics.pl/share/quiz.png");
    });
  });
});
