import { describe, expect, it } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { getOrientationKinds } from "./getOrientationKinds";

const { quiz } = createHolidayExample();

describe("getOrientationKinds()", () => {
  describe("given the orientations of the example quiz", () => {
    it("puts each under its type", () => {
      expect(
        getOrientationKinds(quiz.orientations).map(({ type, orientations }) => [
          type,
          orientations.map(({ name }) => name),
        ]),
      ).toEqual([
        ["place", ["Góry", "Morze"]],
        ["value", ["Spokój", "Przygoda"]],
        ["character", ["Taterniczka", "Baca", "Żeglarka", "Plażowicz"]],
      ]);
    });
  });
});
