import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { getPlayedTrait } from "./getPlayedTrait";

const traits = [
  createOrientation("bike", "Rower"),
  createOrientation("walk", "Spacer"),
];

describe("getPlayedTrait()", () => {
  describe("given an earned trait", () => {
    it("takes it before the others", () => {
      expect(getPlayedTrait({ traits, earnedIds: ["walk"] })).toEqual({
        orientation: traits[1],
        isEarned: true,
      });
    });
  });

  describe("given none", () => {
    it("takes the first of the quiz", () => {
      expect(getPlayedTrait({ traits, earnedIds: [] })).toEqual({
        orientation: traits[0],
        isEarned: false,
      });
    });
  });
});
