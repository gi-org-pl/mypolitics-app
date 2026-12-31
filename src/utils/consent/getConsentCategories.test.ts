import { describe, expect, it } from "vitest";

import { getConsentCategories } from "./getConsentCategories";

describe("getConsentCategories()", () => {
  it("asks about PostHog only in a build that has its project", () => {
    expect(getConsentCategories()).toEqual(["ga4", "adsbygoogle"]);
    expect(getConsentCategories("phc_Test1")).toEqual([
      "ga4",
      "adsbygoogle",
      "posthog",
    ]);
  });
});
