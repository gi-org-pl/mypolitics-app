import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { GOOGLE_LEAVE_TIMEOUT_MS } from "@/constants/auth";
import { goToUrl } from "@/utils/url/goToUrl";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { peekSignInReturn } from "./signInReturn";
import { useGoogleSignInLeave } from "./useGoogleSignInLeave";

vi.mock("@/utils/url/goToUrl", () => ({ goToUrl: vi.fn() }));

const renderLeave = () =>
  renderHook(() => useGoogleSignInLeave("/editor"), {
    wrapper: SessionWrapper(
      createSessionValue({
        client: createFakeAuthClient({
          getGoogleSignInUrl: vi.fn().mockReturnValue("https://api.test/g"),
        }),
      }),
    ),
  });

// The browser shows the page again, from its cache or freshly loaded.
const showPage = (persisted: boolean) => {
  const event = new Event("pageshow") as PageTransitionEvent;

  Object.defineProperty(event, "persisted", { value: persisted });
  act(() => {
    window.dispatchEvent(event);
  });
};

describe("useGoogleSignInLeave", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.mocked(goToUrl).mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
    sessionStorage.clear();
  });

  describe("when Google is pressed", () => {
    it("leaves for the API's address, remembering where to go on", () => {
      const { result } = renderLeave();

      act(() => result.current.leave("google"));

      expect(goToUrl).toHaveBeenCalledWith("https://api.test/g");
      expect(peekSignInReturn()).toBe("/editor");
      expect(result.current.waitingFor).toBe("google");
    });

    it("does nothing on a second press", () => {
      const { result } = renderLeave();

      act(() => result.current.leave("google"));
      act(() => result.current.leave("google"));

      expect(goToUrl).toHaveBeenCalledOnce();
    });

    it("gives the button back when the browser does not leave", () => {
      const { result } = renderLeave();

      act(() => result.current.leave("google"));
      act(() => vi.advanceTimersByTime(GOOGLE_LEAVE_TIMEOUT_MS));

      expect(result.current.waitingFor).toBeUndefined();
    });
  });

  describe("when the browser shows the page again", () => {
    it("gives the button back and forgets where to go on, from its cache", () => {
      const { result } = renderLeave();

      act(() => result.current.leave("google"));
      showPage(true);

      expect(result.current.waitingFor).toBeUndefined();
      expect(peekSignInReturn()).toBeUndefined();
    });

    it("changes nothing for a page freshly loaded", () => {
      const { result } = renderLeave();

      act(() => result.current.leave("google"));
      showPage(false);

      expect(result.current.waitingFor).toBe("google");
      expect(peekSignInReturn()).toBe("/editor");
    });
  });
});
