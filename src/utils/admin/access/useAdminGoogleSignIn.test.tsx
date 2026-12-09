import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { peekSignInReturn } from "@/utils/auth/signInReturn";

import { useAdminGoogleSignIn } from "./useAdminGoogleSignIn";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

// The browser shows the page again, from its cache or freshly loaded.
const showPage = (persisted: boolean) => {
  const event = new Event("pageshow") as PageTransitionEvent;

  Object.defineProperty(event, "persisted", { value: persisted });
  act(() => {
    window.dispatchEvent(event);
  });
};

describe("useAdminGoogleSignIn()", () => {
  const assign = vi.fn();

  beforeEach(() => {
    sessionStorage.clear();
    assign.mockClear();
    vi.stubGlobal("location", { ...window.location, assign });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    sessionStorage.clear();
  });

  describe("given nothing was started", () => {
    it("does not wait", () => {
      const { result } = renderHook(() => useAdminGoogleSignIn(), { wrapper });

      expect(result.current.isWaiting).toBe(false);
    });
  });

  describe("when the admin starts the sign-in on a page of the panel", () => {
    it("remembers the page, goes to Google at the API and waits", () => {
      const { result } = renderHook(() => useAdminGoogleSignIn(), { wrapper });

      act(() => result.current.start("/admin/accounts?status=SUSPENDED"));

      expect(peekSignInReturn()).toBe("/admin/accounts?status=SUSPENDED");
      expect(assign).toHaveBeenCalledWith(
        expect.stringMatching(/\/v1\/session\/google\?language=pl$/),
      );
      expect(result.current.isWaiting).toBe(true);
    });

    it("does not leave a second time while it waits", () => {
      const { result } = renderHook(() => useAdminGoogleSignIn(), { wrapper });

      act(() => result.current.start("/admin/quizzes"));
      act(() => result.current.start("/admin/quizzes"));

      expect(assign).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the admin comes back with the back button to a kept page", () => {
    it("is ready again and forgets the page to go on to", () => {
      const { result } = renderHook(() => useAdminGoogleSignIn(), { wrapper });

      act(() => result.current.start("/admin/quizzes"));
      showPage(true);

      expect(result.current.isWaiting).toBe(false);
      expect(peekSignInReturn()).toBeUndefined();
    });
  });

  describe("when the page is shown freshly loaded", () => {
    it("keeps waiting and keeps the page to go on to", () => {
      const { result } = renderHook(() => useAdminGoogleSignIn(), { wrapper });

      act(() => result.current.start("/admin/quizzes"));
      showPage(false);

      expect(result.current.isWaiting).toBe(true);
      expect(peekSignInReturn()).toBe("/admin/quizzes");
    });
  });

  describe("when the hook is gone", () => {
    it("stops listening to the page being shown", () => {
      const remove = vi.spyOn(window, "removeEventListener");
      const { unmount } = renderHook(() => useAdminGoogleSignIn(), {
        wrapper,
      });

      unmount();

      expect(remove).toHaveBeenCalledWith("pageshow", expect.any(Function));
      remove.mockRestore();
    });
  });
});
