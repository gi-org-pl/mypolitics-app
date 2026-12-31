import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { ConsentState } from "@/types/consent";
import { stopPosthog } from "@/utils/analytics/posthog/stopPosthog";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { ConsentContext } from "@/utils/consent/consentContext";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";

import { usePosthogLoader } from "./usePosthogLoader";

vi.mock("@/utils/analytics/posthog/stopPosthog", () => ({
  stopPosthog: vi.fn(),
}));
vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

const DECIDED = { status: "decided" } as ConsentState;

// The hook inside a router at /quizzes/mypolitics.
const renderLoader = async (
  key: string | undefined,
  isAllowed: boolean,
  state = DECIDED,
) => {
  const consent = { isAllowed };
  const Loader = () => {
    usePosthogLoader(key);
    return null;
  };
  const router = createMemoryRouter([{ path: "*", element: <Loader /> }], {
    initialEntries: ["/quizzes/mypolitics"],
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <ConsentContext
      value={createConsentValue({
        state,
        hasConsent: (id) => id === "necessary" || consent.isAllowed,
      })}
    >
      <RouterProvider router={router} />
      {children}
    </ConsentContext>
  );
  const { rerender } = renderHook(() => undefined, { wrapper });

  await vi.dynamicImportSettled();

  return {
    router,
    withdraw: async () => {
      consent.isAllowed = false;
      rerender();
      await vi.dynamicImportSettled();
    },
  };
};

describe("usePosthogLoader()", () => {
  beforeEach(() => {
    vi.mocked(sendPosthogEvent).mockClear();
    vi.mocked(stopPosthog).mockClear();
    window.history.replaceState(null, "", "/results/abc?compare=def");
  });

  describe("given the consent", () => {
    it("reports every page once, by its masked address", async () => {
      const { router } = await renderLoader("phc_Test1", true);

      expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith(
        "virtual_page_view",
        { page_location: `${window.location.origin}/results/:resultId` },
        "phc_Test1",
      );
      expect(stopPosthog).not.toHaveBeenCalled();

      await act(() => router.navigate("/quizzes"));
      await act(() => router.navigate("/quizzes?sort=new"));

      expect(sendPosthogEvent).toHaveBeenCalledTimes(2);
    });
  });

  describe("when the consent is withdrawn", () => {
    it("stops PostHog", async () => {
      const { withdraw } = await renderLoader("phc_Test1", true);

      await withdraw();

      expect(stopPosthog).toHaveBeenCalledOnce();
      expect(sendPosthogEvent).toHaveBeenCalledOnce();
    });
  });

  describe("given PostHog refused", () => {
    it("clears what an earlier visit left", async () => {
      await renderLoader("phc_Test1", false);

      expect(stopPosthog).toHaveBeenCalledOnce();
      expect(sendPosthogEvent).not.toHaveBeenCalled();
    });
  });

  describe("given no project, or no choice yet", () => {
    it.each([
      ["no project", undefined, "decided"],
      ["a choice not read yet", "phc_Test1", "unknown"],
      ["no choice", "phc_Test1", "undecided"],
    ] as const)("does nothing with %s", async (_, key, status) => {
      await renderLoader(key, true, { status } as ConsentState);

      expect(sendPosthogEvent).not.toHaveBeenCalled();
      expect(stopPosthog).not.toHaveBeenCalled();
    });
  });
});
