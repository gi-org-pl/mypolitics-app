import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";

import { forgetDemographics } from "./forgetDemographics";
import { rememberDemographics } from "./rememberDemographics";
import { useRememberedDemographics } from "./useRememberedDemographics";

describe("useRememberedDemographics()", () => {
  afterEach(() => localStorage.clear());

  it("follows what the browser remembers", () => {
    const { result } = renderHook(() => useRememberedDemographics());
    expect(result.current).toBeUndefined();

    act(() => rememberDemographics(COMPLETE_DEMOGRAPHICS));
    expect(result.current).toEqual(COMPLETE_DEMOGRAPHICS);

    act(forgetDemographics);
    expect(result.current).toBeUndefined();
  });

  it("returns the same values until they change", () => {
    rememberDemographics(COMPLETE_DEMOGRAPHICS);
    const { result, rerender } = renderHook(() => useRememberedDemographics());
    const before = result.current;

    rerender();

    expect(result.current).toBe(before);
  });
});
