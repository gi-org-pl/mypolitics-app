import { describe, expect, it } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { getHolidaySides } from "./getHolidaySides";

describe("getHolidaySides()", () => {
  it("returns the four sides without the characters", () => {
    expect(
      getHolidaySides(createHolidayExample().result).map(
        ({ orientation }) => orientation.name,
      ),
    ).toEqual(["Góry", "Morze", "Spokój", "Przygoda"]);
  });
});
