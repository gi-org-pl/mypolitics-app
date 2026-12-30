import { afterEach, describe, expect, it, vi } from "vitest";

import { REMEMBERED_DEMOGRAPHICS_STORAGE_KEY } from "@/constants/survey";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";

import { rememberDemographics } from "./rememberDemographics";
import { subscribeRememberedDemographics } from "./subscribeRememberedDemographics";

describe("rememberDemographics()", () => {
  afterEach(() => localStorage.clear());

  it("keeps the four values and tells the page", () => {
    const onChange = vi.fn();
    const unsubscribe = subscribeRememberedDemographics(onChange);

    rememberDemographics(COMPLETE_DEMOGRAPHICS);
    unsubscribe();

    expect(
      JSON.parse(
        localStorage.getItem(REMEMBERED_DEMOGRAPHICS_STORAGE_KEY) ?? "null",
      ),
    ).toEqual(COMPLETE_DEMOGRAPHICS);
    expect(onChange).toHaveBeenCalledOnce();
  });

  it("does not keep values in part, and leaves what was kept", () => {
    rememberDemographics(COMPLETE_DEMOGRAPHICS);
    const before = localStorage.getItem(REMEMBERED_DEMOGRAPHICS_STORAGE_KEY);

    rememberDemographics({ age: "106" });

    expect(localStorage.getItem(REMEMBERED_DEMOGRAPHICS_STORAGE_KEY)).toBe(
      before,
    );
  });
});
