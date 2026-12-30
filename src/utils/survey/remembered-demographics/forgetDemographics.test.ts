import { describe, expect, it, vi } from "vitest";

import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";

import { forgetDemographics } from "./forgetDemographics";
import { rememberDemographics } from "./rememberDemographics";
import { subscribeRememberedDemographics } from "./subscribeRememberedDemographics";

describe("forgetDemographics()", () => {
  it("leaves nothing in the browser and tells the page", () => {
    rememberDemographics(COMPLETE_DEMOGRAPHICS);
    const onChange = vi.fn();
    const unsubscribe = subscribeRememberedDemographics(onChange);

    forgetDemographics();
    unsubscribe();

    expect(localStorage).toHaveLength(0);
    expect(onChange).toHaveBeenCalledOnce();
  });
});
