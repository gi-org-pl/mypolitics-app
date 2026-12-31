import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { forgetDemographics } from "@/utils/survey/remembered-demographics/forgetDemographics";
import { rememberDemographics } from "@/utils/survey/remembered-demographics/rememberDemographics";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";

import { useHadRememberedDemographics } from "./useHadRememberedDemographics";

describe("useHadRememberedDemographics()", () => {
  afterEach(() => localStorage.clear());

  it("given nothing remembered is false, also after a removal", () => {
    const { result } = renderHook(() => useHadRememberedDemographics());

    act(forgetDemographics);

    expect(result.current).toBe(false);
  });

  it("given remembered demographics stays true when they are removed", () => {
    rememberDemographics(COMPLETE_DEMOGRAPHICS);
    const { result } = renderHook(() => useHadRememberedDemographics());
    expect(result.current).toBe(true);

    act(forgetDemographics);

    expect(result.current).toBe(true);
  });
});
