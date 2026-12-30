import { describe, expect, it } from "vitest";

import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";

import { parseRememberedDemographics } from "./parseRememberedDemographics";

describe("parseRememberedDemographics()", () => {
  it("reads the four values and nothing beside them", () => {
    expect(
      parseRememberedDemographics(
        JSON.stringify({ ...COMPLETE_DEMOGRAPHICS, region: "other" }),
      ),
    ).toEqual(COMPLETE_DEMOGRAPHICS);
  });

  it.each([
    ["no text", null],
    ["a text that is not JSON", "{"],
    ["JSON that is not an object", "7"],
    ["a set in part", '{"age":"105"}'],
    [
      "a value that is not on its list",
      JSON.stringify({ ...COMPLETE_DEMOGRAPHICS, age: "999" }),
    ],
  ])("given %s reads nothing", (_, text) => {
    expect(parseRememberedDemographics(text)).toBeUndefined();
  });
});
