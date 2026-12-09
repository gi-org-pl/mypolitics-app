import { render } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { AuthSession } from "@/types/auth";
import { AuthSessionContext } from "@/utils/auth/authSessionContext";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";

import { peekSignInReturn, rememberSignInReturn } from "./signInReturn";
import { useSignInReturn } from "./useSignInReturn";

const { track } = vi.hoisted(() => ({ track: vi.fn() }));

vi.mock("@/utils/analytics/useTrackEvent", () => ({
  useTrackEvent: () => track,
}));

const SIGNED_IN: AuthSession = {
  status: "signed-in",
  account: createAuthAccount({ signedInWith: "google" }),
};

const Probe = () => {
  useSignInReturn();

  return null;
};

// The hook on a page of a memory router, with the given session.
const renderReturn = (session: AuthSession, entry = "/") => {
  const router = createMemoryRouter([{ path: "*", element: <Probe /> }], {
    initialEntries: [entry],
  });

  render(
    <AuthSessionContext value={createSessionValue({ session })}>
      <RouterProvider router={router} />
    </AuthSessionContext>,
  );

  return () => router.state;
};

describe("useSignInReturn()", () => {
  beforeEach(() => {
    sessionStorage.clear();
    track.mockClear();
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  describe("given a Google sign-in brought the person home, signed in", () => {
    it("reports it with Google and goes on to the remembered page, replacing home", async () => {
      rememberSignInReturn("/quizzes/mypolitics");

      const state = renderReturn(SIGNED_IN);

      await vi.waitFor(() =>
        expect(state().location.pathname).toBe("/quizzes/mypolitics"),
      );
      expect(state().historyAction).toBe("REPLACE");
      expect(track).toHaveBeenCalledWith("sign_in_complete", {
        method: "google",
      });
      expect(peekSignInReturn()).toBeUndefined();
    });

    it("stays home when home was the page that asked", () => {
      rememberSignInReturn("/");

      const state = renderReturn(SIGNED_IN);

      expect(state().location.pathname).toBe("/");
      expect(track).toHaveBeenCalledOnce();
      expect(peekSignInReturn()).toBeUndefined();
    });
  });

  describe("given nothing remembered", () => {
    it("does nothing", () => {
      const state = renderReturn(SIGNED_IN);

      expect(state().location.pathname).toBe("/");
      expect(track).not.toHaveBeenCalled();
    });
  });

  describe("given the person is not signed in", () => {
    it("keeps the remembered page for the next attempt", () => {
      rememberSignInReturn("/editor");

      renderReturn({ status: "signed-out" });

      expect(peekSignInReturn()).toBe("/editor");
      expect(track).not.toHaveBeenCalled();
    });
  });

  describe("given another page than home", () => {
    it("does nothing", () => {
      rememberSignInReturn("/editor");

      const state = renderReturn(SIGNED_IN, "/quizzes");

      expect(state().location.pathname).toBe("/quizzes");
      expect(peekSignInReturn()).toBe("/editor");
    });
  });
});
