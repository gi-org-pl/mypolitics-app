import { describe, expect, it } from "vitest";

import { EXAMPLE_HOLIDAY_ANSWERS } from "@/constants/how-it-works";

import { createHolidayExample } from "./createHolidayExample";

describe("createHolidayExample()", () => {
  describe("given no answers", () => {
    it("takes the sample ones of the page", () => {
      const { answers, result } = createHolidayExample();

      expect(answers).toBe(EXAMPLE_HOLIDAY_ANSWERS);
      expect(result.mountains.points).toBe(4);
    });
  });

  describe("given answers", () => {
    it("calculates the result from them", () => {
      expect(createHolidayExample({ trail: "agree" }).result).toMatchObject({
        mountains: { points: 1 },
        sea: { points: 0 },
      });
    });
  });
});
