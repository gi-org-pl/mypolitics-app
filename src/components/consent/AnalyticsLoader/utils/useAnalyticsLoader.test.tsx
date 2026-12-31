import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  AD_COOKIE_PATTERN,
  ANALYTICS_COOKIE_PATTERN,
} from "@/constants/analytics";
import type { ConsentCategory } from "@/types/consent";
import { clearCookies } from "@/utils/analytics/clearCookies";
import { setAnalyticsDisabled } from "@/utils/analytics/setAnalyticsDisabled";
import { startAnalytics } from "@/utils/analytics/startAnalytics";
import { stopAnalytics } from "@/utils/analytics/stopAnalytics";
import { ConsentContext } from "@/utils/consent/consentContext";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";

import { useAnalyticsLoader } from "./useAnalyticsLoader";

vi.mock("@/utils/analytics/setAnalyticsDisabled", () => ({
  setAnalyticsDisabled: vi.fn(),
}));
vi.mock("@/utils/analytics/startAnalytics", () => ({
  startAnalytics: vi.fn(),
}));
vi.mock("@/utils/analytics/stopAnalytics", () => ({ stopAnalytics: vi.fn() }));
vi.mock("@/utils/analytics/clearCookies", () => ({ clearCookies: vi.fn() }));

// The hook with the scripts the person allowed, and the way to change them.
const renderLoader = (
  gtmId: string | undefined,
  allowed: ConsentCategory[],
) => {
  let current = allowed;
  const wrapper = ({ children }: { children: ReactNode }) => (
    <ConsentContext
      value={createConsentValue({
        hasConsent: (category: ConsentCategory) =>
          category === "necessary" || current.includes(category),
      })}
    >
      {children}
    </ConsentContext>
  );
  const view = renderHook(() => useAnalyticsLoader(gtmId), { wrapper });

  return {
    change: (next: ConsentCategory[]) => {
      current = next;
      view.rerender();
    },
  };
};

describe("useAnalyticsLoader()", () => {
  beforeEach(() => {
    vi.mocked(setAnalyticsDisabled).mockClear();
    vi.mocked(startAnalytics).mockClear();
    vi.mocked(stopAnalytics).mockClear();
    vi.mocked(clearCookies).mockClear();
  });

  describe("given a container and Google Analytics 4 allowed", () => {
    it("starts with analytics granted and advertising denied", () => {
      renderLoader("GTM-TEST1", ["ga4"]);

      expect(startAnalytics).toHaveBeenCalledWith("GTM-TEST1", {
        analytics: true,
        ads: false,
      });
      expect(clearCookies).not.toHaveBeenCalledWith(ANALYTICS_COOKIE_PATTERN);
      expect(clearCookies).toHaveBeenCalledWith(AD_COOKIE_PATTERN);
    });
  });

  describe("given Ads by Google allowed alone", () => {
    it("starts with the advertising signals granted", () => {
      renderLoader("GTM-TEST1", ["adsbygoogle"]);

      expect(startAnalytics).toHaveBeenCalledWith("GTM-TEST1", {
        analytics: false,
        ads: true,
      });
    });
  });

  describe("given a script the app does not load allowed alone", () => {
    it("starts nothing", () => {
      renderLoader("GTM-TEST1", ["hotjar"]);

      expect(startAnalytics).not.toHaveBeenCalled();
    });
  });

  describe("when the person takes the consent back", () => {
    it("withdraws analytics", () => {
      const loader = renderLoader("GTM-TEST1", ["ga4"]);

      loader.change([]);

      expect(stopAnalytics).toHaveBeenCalledOnce();
    });

    it("switches Google Analytics off before it tells it about the change", () => {
      const loader = renderLoader("GTM-TEST1", ["ga4"]);

      expect(setAnalyticsDisabled).toHaveBeenLastCalledWith(false);

      loader.change([]);

      expect(setAnalyticsDisabled).toHaveBeenLastCalledWith(true);
      expect(
        vi.mocked(setAnalyticsDisabled).mock.invocationCallOrder.at(-1),
      ).toBeLessThan(vi.mocked(stopAnalytics).mock.invocationCallOrder[0]);
    });
  });

  describe("when the person takes back Google Analytics 4 and keeps Ads by Google", () => {
    it("updates the consent and removes the cookies of Google Analytics", () => {
      const loader = renderLoader("GTM-TEST1", ["ga4", "adsbygoogle"]);

      loader.change(["adsbygoogle"]);

      expect(startAnalytics).toHaveBeenLastCalledWith("GTM-TEST1", {
        analytics: false,
        ads: true,
      });
      expect(setAnalyticsDisabled).toHaveBeenLastCalledWith(true);
      expect(clearCookies).toHaveBeenCalledWith(ANALYTICS_COOKIE_PATTERN);
      expect(clearCookies).not.toHaveBeenCalledWith(AD_COOKIE_PATTERN);
      expect(stopAnalytics).not.toHaveBeenCalled();
    });
  });

  describe("when the person takes back Ads by Google and keeps Google Analytics 4", () => {
    it("updates the consent and removes the cookies of the advertising", () => {
      const loader = renderLoader("GTM-TEST1", ["ga4", "adsbygoogle"]);

      vi.mocked(clearCookies).mockClear();
      loader.change(["ga4"]);

      expect(startAnalytics).toHaveBeenLastCalledWith("GTM-TEST1", {
        analytics: true,
        ads: false,
      });
      expect(clearCookies).toHaveBeenCalledWith(AD_COOKIE_PATTERN);
      expect(clearCookies).not.toHaveBeenCalledWith(ANALYTICS_COOKIE_PATTERN);
      expect(stopAnalytics).not.toHaveBeenCalled();
    });
  });

  describe("given no container", () => {
    it("neither starts nor withdraws anything", () => {
      renderLoader(undefined, ["ga4", "adsbygoogle"]);

      expect(startAnalytics).not.toHaveBeenCalled();
      expect(stopAnalytics).not.toHaveBeenCalled();
    });
  });
});
