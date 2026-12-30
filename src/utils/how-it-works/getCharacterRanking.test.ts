import { describe, expect, it } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { getCharacterRanking } from "./getCharacterRanking";

const getNames = (...args: Parameters<typeof createHolidayExample>) =>
  getCharacterRanking(createHolidayExample(...args).result).map(
    ({ orientation }) => orientation.name,
  );

describe("getCharacterRanking()", () => {
  describe("given different percents", () => {
    it("puts the best match first", () => {
      expect(
        getNames({ trail: "strongly-disagree", plan: "disagree" }),
      ).toEqual(["Plażowicz", "Żeglarka", "Baca", "Taterniczka"]);
    });
  });

  describe("given the same percents", () => {
    it("keeps the order of the quiz", () => {
      expect(getNames({})).toEqual([
        "Taterniczka",
        "Baca",
        "Żeglarka",
        "Plażowicz",
      ]);
    });
  });
});
