import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { ConsentCategory } from "@/types/consent";
import { startAnalytics } from "@/utils/analytics/startAnalytics";
import { stopAnalytics } from "@/utils/analytics/stopAnalytics";
import { ConsentContext } from "@/utils/consent/consentContext";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";

import { useAnalyticsLoader } from "./useAnalyticsLoader";

vi.mock("@/utils/analytics/startAnalytics", () => ({
  startAnalytics: vi.fn(),
}));
vi.mock("@/utils/analytics/stopAnalytics", () => ({ stopAnalytics: vi.fn() }));

const renderLoader = (gtmId: string | undefined, analytics: boolean) => {
  let isAllowed = analytics;
  const wrapper = ({ children }: { children: ReactNode }) => (
    <ConsentContext
      value={createConsentValue({
        hasConsent: (category: ConsentCategory) =>
          category === "necessary" || isAllowed,
      })}
    >
      {children}
    </ConsentContext>
  );
  const view = renderHook(() => useAnalyticsLoader(gtmId), { wrapper });

  return {
    change: (next: boolean) => {
      isAllowed = next;
      view.rerender();
    },
  };
};

describe("useAnalyticsLoader()", () => {
  beforeEach(() => {
    vi.mocked(startAnalytics).mockClear();
    vi.mocked(stopAnalytics).mockClear();
  });

  describe("given a container and analytics allowed", () => {
    it("starts analytics with it", () => {
      renderLoader("GTM-TEST1", true);

      expect(startAnalytics).toHaveBeenCalledWith("GTM-TEST1");
    });
  });

  describe("given analytics refused", () => {
    it("starts nothing", () => {
      renderLoader("GTM-TEST1", false);

      expect(startAnalytics).not.toHaveBeenCalled();
    });
  });

  describe("when the person takes the consent back", () => {
    it("withdraws analytics", () => {
      const loader = renderLoader("GTM-TEST1", true);

      loader.change(false);

      expect(stopAnalytics).toHaveBeenCalledOnce();
    });
  });

  describe("given no container", () => {
    it("neither starts nor withdraws anything", () => {
      renderLoader(undefined, true);

      expect(startAnalytics).not.toHaveBeenCalled();
      expect(stopAnalytics).not.toHaveBeenCalled();
    });
  });
});
