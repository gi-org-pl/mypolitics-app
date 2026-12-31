import { afterEach, describe, expect, it, vi } from "vitest";

import { saveConsent } from "@/utils/vitest/consent/saveConsent";

import { hasPosthogConsent } from "./hasPosthogConsent";

describe("hasPosthogConsent()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("is true only when the stored choice allows PostHog", () => {
    expect(hasPosthogConsent()).toBe(false);

    saveConsent("ga4", "amplitude");
    expect(hasPosthogConsent()).toBe(false);

    saveConsent("posthog");
    expect(hasPosthogConsent()).toBe(true);
  });

  it("is false when the browser has no storage", () => {
    saveConsent("posthog");
    vi.stubGlobal("localStorage", undefined);

    expect(hasPosthogConsent()).toBe(false);
  });
});
