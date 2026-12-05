import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { ConsentCategory } from "@/types/consent";
import { trackPageView } from "@/utils/analytics/trackPageView";
import { ConsentContext } from "@/utils/consent/consentContext";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";

import { useAnalyticsPageView } from "./useAnalyticsPageView";

vi.mock("@/utils/analytics/trackPageView", () => ({ trackPageView: vi.fn() }));

// The hook inside a router at /quizzes/mypolitics.
const renderPageView = (gtmId: string | undefined, analytics: boolean) => {
  const wrapper = ({ children }: { children: ReactNode }) => {
    const router = createMemoryRouter([{ path: "*", element: children }], {
      initialEntries: ["/quizzes/mypolitics"],
    });

    return (
      <ConsentContext
        value={createConsentValue({
          hasConsent: (category: ConsentCategory) =>
            category === "necessary" || analytics,
        })}
      >
        <RouterProvider router={router} />
      </ConsentContext>
    );
  };

  renderHook(() => useAnalyticsPageView(gtmId), { wrapper });
};

describe("useAnalyticsPageView()", () => {
  beforeEach(() => {
    vi.mocked(trackPageView).mockClear();
  });

  describe("given analytics running", () => {
    it("reports the page on screen", () => {
      renderPageView("GTM-TEST1", true);

      expect(trackPageView).toHaveBeenCalledOnce();
    });
  });

  describe("given analytics refused, or no container", () => {
    it.each([
      ["GTM-TEST1", false],
      [undefined, true],
    ] as const)("reports nothing with %j", (gtmId, analytics) => {
      renderPageView(gtmId, analytics);

      expect(trackPageView).not.toHaveBeenCalled();
    });
  });
});
