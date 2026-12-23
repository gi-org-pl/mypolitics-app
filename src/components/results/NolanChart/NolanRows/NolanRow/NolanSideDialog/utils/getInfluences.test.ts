import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { getInfluences } from "./getInfluences";

const toMembers = (pulls: (number | undefined)[]) =>
  pulls.map((pull, index) => ({
    orientation: createOrientation(`o${index}`),
    pull,
  }));

describe("getInfluences()", () => {
  describe("given pulls that lose points when each is rounded", () => {
    it("rounds the largest fractions up, so that they give the rounded total", () => {
      // Rounded one by one they give 25.
      expect(getInfluences(toMembers([8.4, 6.45, 6.4, 3.45, 2.3]), 27)).toEqual(
        [8, 7, 6, 4, 2],
      );
    });
  });

  describe("given pulls that gain points when each is rounded", () => {
    it("rounds the smallest fractions down", () => {
      // Rounded one by one they give 21.
      expect(getInfluences(toMembers([10.8, 5.7, 3.5]), 20)).toEqual([
        11, 6, 3,
      ]);
    });
  });

  describe("given equal fractions", () => {
    it("rounds the first listed up", () => {
      expect(getInfluences(toMembers([20.5, 10.5]), 31)).toEqual([21, 10]);
    });
  });

  describe("given an orientation without a pull", () => {
    it("gives it no influence", () => {
      expect(getInfluences(toMembers([20.6, undefined]), 20.6)).toEqual([
        21,
        undefined,
      ]);
    });
  });
});
