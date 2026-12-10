import { act, render } from "@testing-library/react";
import type { MouseEvent } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PATHS } from "@/constants/paths";
import type { RequireAuth } from "@/types/auth";
import { AuthDialogContext } from "@/utils/auth/authDialogContext";

import { useStartQuiz } from "./useStartQuiz";

// The hook runs on the general landing page of a memory router, under a
// requireAuth that either lets the action through, as for a signed-in
// person, or keeps it, as the dialog does until the visitor signs in.
const renderStartQuiz = (isSignedIn: boolean) => {
  const requireAuth = vi.fn<RequireAuth>((_intent, action) => {
    if (isSignedIn) action();

    return () => undefined;
  });
  let startQuiz: ReturnType<typeof useStartQuiz> = () => undefined;
  const Probe = () => {
    startQuiz = useStartQuiz();

    return null;
  };
  const router = createMemoryRouter(
    [
      { path: PATHS.editorLanding, element: <Probe /> },
      { path: PATHS.editorNew, element: null },
    ],
    { initialEntries: [PATHS.editorLanding] },
  );

  render(
    <AuthDialogContext value={requireAuth}>
      <RouterProvider router={router} />
    </AuthDialogContext>,
  );

  const event = {
    button: 0,
    metaKey: false,
    ctrlKey: false,
    shiftKey: false,
    altKey: false,
    preventDefault: vi.fn(),
  };

  return {
    requireAuth,
    router,
    event,
    press: (modifiers: Partial<typeof event> = {}) =>
      act(() =>
        startQuiz({
          ...event,
          ...modifiers,
        } as unknown as MouseEvent<HTMLAnchorElement>),
      ),
  };
};

describe("useStartQuiz()", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("given a build with the editor", () => {
    describe("when a signed-in person presses the start", () => {
      it("keeps the link from opening by itself, asks for an account for creating a quiz, then opens the new quiz", () => {
        vi.stubEnv("VITE_EDITOR", "true");
        const { requireAuth, router, event, press } = renderStartQuiz(true);

        press();

        expect(event.preventDefault).toHaveBeenCalledTimes(1);
        expect(requireAuth).toHaveBeenCalledWith(
          "create-quiz",
          expect.any(Function),
        );
        expect(router.state.location.pathname).toBe(PATHS.editorNew);
      });
    });

    describe("when a signed-out visitor presses the start", () => {
      it("stays on the page while the account is asked for", () => {
        vi.stubEnv("VITE_EDITOR", "true");
        const { router, press } = renderStartQuiz(false);

        press();

        expect(router.state.location.pathname).toBe(PATHS.editorLanding);
      });
    });
  });

  describe.each([
    ["a modifier key", { ctrlKey: true }],
    ["the command key", { metaKey: true }],
    ["the middle button", { button: 1 }],
  ])("when the start is pressed with %s", (_, modifiers) => {
    it("leaves the link to the browser and asks for nothing", () => {
      vi.stubEnv("VITE_EDITOR", "true");
      const { requireAuth, event, press } = renderStartQuiz(false);

      press(modifiers);

      expect(event.preventDefault).not.toHaveBeenCalled();
      expect(requireAuth).not.toHaveBeenCalled();
    });
  });

  describe("given a build without the editor", () => {
    it("asks for the account and goes nowhere", () => {
      vi.stubEnv("VITE_EDITOR", "");
      const { requireAuth, router, press } = renderStartQuiz(true);

      press();

      expect(requireAuth).toHaveBeenCalledTimes(1);
      expect(router.state.location.pathname).toBe(PATHS.editorLanding);
    });
  });
});
