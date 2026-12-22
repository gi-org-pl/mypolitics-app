import { describe, expect, it } from "vitest";

import type { AvatarValue } from "@/types/avatar";
import type { QuizOrientation } from "@/types/orientation";

import {
  CATALOGUE_ORIENTATION_LIMIT,
  getCatalogueOrientations,
} from "./getCatalogueOrientations";

const identity = (id: string): QuizOrientation => ({
  id,
  type: "identity",
  color: "#00B3DB",
  nameForms: { masculine: `${id} m`, feminine: `${id} f` },
  imageUrlForms: { masculine: `/${id}-m.png`, feminine: `/${id}-f.png` },
});

const party = (id: string, isHidden?: boolean): QuizOrientation => ({
  id,
  type: "party",
  name: id,
  isHidden,
});

describe("getCatalogueOrientations()", () => {
  describe("given a quiz with identities and parties", () => {
    it("draws its identities, female and male in turn", () => {
      expect(
        getCatalogueOrientations([party("a"), identity("x"), identity("y")]),
      ).toEqual([
        { name: "x f", color: "#00B3DB", imageUrl: "/x-f.png" },
        { name: "y m", color: "#00B3DB", imageUrl: "/y-m.png" },
      ]);
    });
  });

  describe("given the type of orientation to draw", () => {
    it("draws those instead of the identities", () => {
      expect(
        getCatalogueOrientations([identity("x"), party("a")], "party"),
      ).toEqual([{ name: "a" }]);
    });
  });

  describe("given a quiz without orientations of the type", () => {
    it("draws all of them that are shown, in order", () => {
      expect(
        getCatalogueOrientations([party("a"), party("b", true), party("c")]),
      ).toEqual([{ name: "a" }, { name: "c" }]);
    });
  });

  describe("given more orientations than a card draws", () => {
    it("keeps the first ones", () => {
      const parties = Array.from({ length: 20 }, (_, index) =>
        party(`p${index}`),
      );

      expect(getCatalogueOrientations(parties)).toHaveLength(
        CATALOGUE_ORIENTATION_LIMIT,
      );
    });
  });

  describe("given an orientation without a name", () => {
    it("names it with an empty text", () => {
      expect(getCatalogueOrientations([{ id: "n", type: "ideology" }])).toEqual(
        [{ name: "" }],
      );
    });
  });

  describe("given an orientation drawn by an avatar", () => {
    const avatar: AvatarValue = { kind: "emoji", emoji: "🦉" };

    it("gives the avatar when it has no image", () => {
      expect(
        getCatalogueOrientations([
          { id: "k", type: "identity", name: "k", avatar },
        ]),
      ).toEqual([{ name: "k", avatar }]);
    });

    it("gives the image alone when it has one", () => {
      expect(
        getCatalogueOrientations([
          { id: "k", type: "identity", name: "k", avatar, imageUrl: "/k.png" },
        ]),
      ).toEqual([{ name: "k", imageUrl: "/k.png" }]);
    });
  });

  describe("given an image address with a timestamp in its query", () => {
    it("draws the image without it", () => {
      expect(
        getCatalogueOrientations([
          { id: "k", type: "party", name: "k", imageUrl: "/k.png?2953781" },
        ]),
      ).toEqual([{ name: "k", imageUrl: "/k.png" }]);
    });
  });
});
