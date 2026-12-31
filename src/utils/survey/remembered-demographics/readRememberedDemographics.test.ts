import { afterEach, describe, expect, it } from "vitest";

import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";

import { readRememberedDemographics } from "./readRememberedDemographics";
import { rememberDemographics } from "./rememberDemographics";

describe("readRememberedDemographics()", () => {
  afterEach(() => localStorage.clear());

  it("reads what was remembered, and nothing before that", () => {
    expect(readRememberedDemographics()).toBeUndefined();

    rememberDemographics(COMPLETE_DEMOGRAPHICS);

    expect(readRememberedDemographics()).toEqual(COMPLETE_DEMOGRAPHICS);
  });
});
