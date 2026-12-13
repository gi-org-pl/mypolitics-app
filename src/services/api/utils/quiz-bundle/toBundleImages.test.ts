import { describe, expect, it } from "vitest";

import {
  legacyEffectsSchema,
  legacyQuizSchema,
} from "@/services/api/schemas/legacyQuiz";
import { bundleOrientationSchema } from "@/services/api/schemas/quizBundle";

import { legacyEffects, legacyQuiz } from "./legacyQuiz.fixtures";
import { toBundleImages } from "./toBundleImages";
import { toBundleOrientations } from "./toBundleOrientations";

const TILE =
  "https://assets.mypolitics.pl/assets/library/party-testowa.0123abcd.webp";

const orientations = toBundleOrientations(
  legacyQuizSchema.parse(legacyQuiz),
  legacyEffectsSchema.parse(legacyEffects),
);

const imagesOf = (given: ReturnType<typeof toBundleImages>) =>
  given.map(({ generalName, logoUrl }) => [generalName.pl, logoUrl]);

describe("toBundleImages", () => {
  describe("given a library file by the type and the name of an orientation", () => {
    const withImages = toBundleImages(orientations, {
      PARTY: { "Partia Testowa": TILE },
    });

    it("writes its address as the image of its orientation, and leaves the rest as they are", () => {
      expect(imagesOf(withImages)).toEqual([
        ["Lewica", orientations[0].logoUrl],
        ["Prawica", orientations[1].logoUrl],
        ["Ekologia", orientations[2].logoUrl],
        ["Partia Testowa", TILE],
      ]);
      expect(withImages[0]).toBe(orientations[0]);
    });

    it("gives only bodies the API takes", () => {
      for (const orientation of withImages) {
        expect(bundleOrientationSchema.safeParse(orientation).success).toBe(
          true,
        );
      }
    });
  });

  describe("given the background colour of the tile's asset", () => {
    const withColors = toBundleImages(
      orientations,
      { PARTY: { "Partia Testowa": TILE } },
      { "party-testowa": "#16463C", "party-inna": "#000000" },
    );

    it("gives the orientation that colour as well, and leaves the rest as they are", () => {
      expect(withColors[3]).toMatchObject({ logoUrl: TILE, color: "#16463C" });
      expect(withColors[0]).toBe(orientations[0]);
    });
  });

  describe("given colours of other assets only", () => {
    it("keeps the colour of the orientation", () => {
      const [, , , party] = toBundleImages(
        orientations,
        { PARTY: { "Partia Testowa": TILE } },
        { "party-inna": "#000000" },
      );

      expect(party.color).toBe(orientations[3].color);
    });
  });

  describe("given an image under the name of an orientation of another type", () => {
    it("throws", () => {
      expect(() =>
        toBundleImages(orientations, { IDEOLOGY: { "Partia Testowa": TILE } }),
      ).toThrow('No IDEOLOGY orientation named "Partia Testowa"');
    });
  });

  describe("given an address that is not a file of the library", () => {
    it("throws", () => {
      expect(() =>
        toBundleImages(orientations, {
          PARTY: {
            "Partia Testowa": "https://files.mypolitics.pl/icons/partia.png",
          },
        }),
      ).toThrow('The image of "Partia Testowa" is not a file of the library');
    });
  });

  describe("given no images", () => {
    it("leaves every orientation as it is", () => {
      expect(toBundleImages(orientations, { PARTY: undefined })).toEqual(
        orientations,
      );
    });
  });

  describe("given an orientation with no Polish name", () => {
    it("gives it no image", () => {
      const english = { ...orientations[3], generalName: { en: "Party" } };

      expect(toBundleImages([english], { PARTY: {} })[0]).toBe(english);
    });
  });
});
