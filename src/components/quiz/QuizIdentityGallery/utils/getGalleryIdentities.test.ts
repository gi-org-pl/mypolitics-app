import { describe, expect, it } from "vitest";

import type { QuizOrientation } from "@/types/orientation";

import { getGalleryIdentities } from "./getGalleryIdentities";

const identity = (
  id: string,
  masculine: string,
  feminine?: string,
): QuizOrientation => ({
  id,
  type: "identity",
  nameForms: { masculine, feminine },
  imageUrlForms: {
    masculine: `/${id}-m.svg`,
    feminine: feminine && `/${id}-f.svg`,
  },
});

describe("getGalleryIdentities()", () => {
  describe("given identities with both forms", () => {
    it("shows the female and the male form in turn, female first", () => {
      expect(
        getGalleryIdentities([
          identity("a", "Socjalista", "Socjalistka"),
          identity("b", "Postępowiec", "Postępowczyni"),
          identity("c", "Patriota", "Patriotka"),
        ]).map(({ name, imageUrl }) => [name, imageUrl]),
      ).toEqual([
        ["Socjalistka", "/a-f.svg"],
        ["Postępowiec", "/b-m.svg"],
        ["Patriotka", "/c-f.svg"],
      ]);
    });
  });

  describe("given an identity with one form", () => {
    it("shows that form wherever it stands", () => {
      expect(
        getGalleryIdentities([identity("a", "Libertarianin")])[0].name,
      ).toBe("Libertarianin");
    });
  });

  describe("given orientations of other types and hidden identities", () => {
    it("leaves them out and keeps the quiz's order", () => {
      expect(
        getGalleryIdentities([
          { id: "ideology", type: "ideology", name: "Liberalizm" },
          identity("a", "A"),
          { ...identity("hidden", "H"), isHidden: true },
          identity("b", "B"),
        ]).map(({ id }) => id),
      ).toEqual(["a", "b"]);
    });
  });
});
