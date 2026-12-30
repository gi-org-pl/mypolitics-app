import { describe, expect, it } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { getHolidayAxes } from "./getHolidayAxes";

describe("getHolidayAxes()", () => {
  describe("given the result of the sample answers", () => {
    const axes = getHolidayAxes(createHolidayExample().result);

    it("pairs the sides of each axis", () => {
      expect(
        axes.map(({ start, end }) => [
          start.orientation.name,
          end.orientation.name,
        ]),
      ).toEqual([
        ["Góry", "Morze"],
        ["Spokój", "Przygoda"],
      ]);
    });
  });
});
