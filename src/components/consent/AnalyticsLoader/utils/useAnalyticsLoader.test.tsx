import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { ConsentCategory } from "@/types/consent";
import { clearAnalyticsCookies } from "@/utils/analytics/clearAnalyticsCookies";
import { startAnalytics } from "@/utils/analytics/startAnalytics";
import { stopAnalytics } from "@/utils/analytics/stopAnalytics";
import { ConsentContext } from "@/utils/consent/consentContext";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";

import { useAnalyticsLoader } from "./useAnalyticsLoader";

vi.mock("@/utils/analytics/startAnalytics", () => ({
  startAnalytics: vi.fn(),
}));
vi.mock("@/utils/analytics/stopAnalytics", () => ({ stopAnalytics: vi.fn() }));
vi.mock("@/utils/analytics/clearAnalyticsCookies", () => ({
  clearAnalyticsCookies: vi.fn(),
}));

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
    vi.mocked(startAnalytics).mockClear();
    vi.mocked(stopAnalytics).mockClear();
    vi.mocked(clearAnalyticsCookies).mockClear();
  });

  describe("given a container and Google Analytics 4 allowed", () => {
    it("starts with analytics granted and advertising denied", () => {
      renderLoader("GTM-TEST1", ["ga4"]);

      expect(startAnalytics).toHaveBeenCalledWith("GTM-TEST1", {
        analytics: true,
        ads: false,
      });
      expect(clearAnalyticsCookies).not.toHaveBeenCalled();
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
  });

  describe("when the person takes back Google Analytics 4 and keeps Ads by Google", () => {
    it("updates the consent and removes the cookies of Google Analytics", () => {
      const loader = renderLoader("GTM-TEST1", ["ga4", "adsbygoogle"]);

      loader.change(["adsbygoogle"]);

      expect(startAnalytics).toHaveBeenLastCalledWith("GTM-TEST1", {
        analytics: false,
        ads: true,
      });
      expect(clearAnalyticsCookies).toHaveBeenCalledOnce();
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
