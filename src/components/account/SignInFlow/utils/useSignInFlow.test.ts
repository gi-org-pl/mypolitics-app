import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { peekSignInReturn } from "@/utils/auth/signInReturn";
import { goToUrl } from "@/utils/url/goToUrl";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";
import { useSignInFlow } from "./useSignInFlow";

vi.mock("@/utils/url/goToUrl", () => ({ goToUrl: vi.fn() }));

const GOOGLE_URL = "https://api.mypolitics.test/api/v1/session/google";

const renderFlow = (onBusyChange = vi.fn()) => {
  const client = createFakeAuthClient({
    getGoogleSignInUrl: vi.fn().mockReturnValue(GOOGLE_URL),
  });
  const view = renderHook(
    () => useSignInFlow({ returnTo: "/quizzes/mypolitics", onBusyChange }),
    {
      wrapper: SessionWrapper(createSessionValue({ client })),
    },
  );

  return { ...view, client, onBusyChange };
};

describe("useSignInFlow()", () => {
  beforeEach(() => {
    vi.mocked(goToUrl).mockClear();
    sessionStorage.clear();
  });

  describe("given the card is shown", () => {
    it("waits for no provider", () => {
      expect(renderFlow().result.current.state).toEqual({});
    });
  });

  describe("given Google is chosen", () => {
    it("leaves for the API's address in the app's language", () => {
      const { result, client } = renderFlow();

      act(() => result.current.chooseProvider("google"));

      expect(client.getGoogleSignInUrl).toHaveBeenCalledWith({
        language: "pl",
      });
      expect(goToUrl).toHaveBeenCalledWith(GOOGLE_URL);
    });

    it("shows Google as waiting and says the flow is busy", () => {
      const { result, onBusyChange } = renderFlow();

      act(() => result.current.chooseProvider("google"));

      expect(result.current.state).toEqual({ waitingFor: "google" });
      expect(onBusyChange).toHaveBeenCalledWith(true);
    });

    it("remembers the page to come back to", () => {
      const { result } = renderFlow();

      act(() => result.current.chooseProvider("google"));

      expect(peekSignInReturn()).toBe("/quizzes/mypolitics");
    });

    it("ignores a second press while the page is leaving", () => {
      const { result } = renderFlow();

      act(() => result.current.chooseProvider("google"));
      act(() => result.current.chooseProvider("google"));

      expect(goToUrl).toHaveBeenCalledOnce();
    });
  });

  describe("given no listener of the busy state", () => {
    it("still leaves for Google", () => {
      const { result } = renderHook(() => useSignInFlow({ returnTo: "/" }), {
        wrapper: SessionWrapper(createSessionValue()),
      });

      act(() => result.current.chooseProvider("google"));

      expect(goToUrl).toHaveBeenCalledOnce();
    });
  });

  describe("given the page comes back from the browser's cache", () => {
    const pageShow = (persisted: boolean) =>
      Object.assign(new Event("pageshow"), { persisted });

    it("is ready for a new press and no longer busy", () => {
      const { result, onBusyChange } = renderFlow();
      act(() => result.current.chooseProvider("google"));

      act(() => {
        window.dispatchEvent(pageShow(true));
      });

      expect(result.current.state).toEqual({});
      expect(onBusyChange).toHaveBeenLastCalledWith(false);

      act(() => result.current.chooseProvider("google"));

      expect(goToUrl).toHaveBeenCalledTimes(2);
    });

    it("keeps waiting on a page that was loaded anew", () => {
      const { result } = renderFlow();
      act(() => result.current.chooseProvider("google"));

      act(() => {
        window.dispatchEvent(pageShow(false));
      });

      expect(result.current.state).toEqual({ waitingFor: "google" });
    });
  });
});
