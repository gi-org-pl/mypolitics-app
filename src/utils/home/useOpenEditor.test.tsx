import { act, render } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PATHS } from "@/constants/paths";
import type { RequireAuth } from "@/types/auth";
import { AuthDialogContext } from "@/utils/auth/authDialogContext";

import { useOpenEditor } from "./useOpenEditor";

// The hook runs on the home page of a memory router, under a requireAuth that
// either lets the action through, as for a signed-in person, or keeps it, as
// the dialog does until the visitor signs in.
const renderOpenEditor = (isSignedIn: boolean) => {
  const requireAuth = vi.fn<RequireAuth>((_intent, action) => {
    if (isSignedIn) action();

    return () => undefined;
  });
  let openEditor = () => undefined as void;
  const Probe = () => {
    openEditor = useOpenEditor();

    return null;
  };
  const router = createMemoryRouter(
    [
      { path: PATHS.home, element: <Probe /> },
      { path: PATHS.editor, element: null },
    ],
    { initialEntries: [PATHS.home] },
  );

  render(
    <AuthDialogContext value={requireAuth}>
      <RouterProvider router={router} />
    </AuthDialogContext>,
  );

  return { requireAuth, router, openEditor: () => act(() => openEditor()) };
};

describe("useOpenEditor()", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("given a build with the editor", () => {
    describe("when a signed-in person opens the editor", () => {
      it("asks for an account for creating a quiz, then goes to the author's quizzes", () => {
        vi.stubEnv("VITE_EDITOR", "true");
        const { requireAuth, router, openEditor } = renderOpenEditor(true);

        openEditor();

        expect(requireAuth).toHaveBeenCalledWith(
          "create-quiz",
          expect.any(Function),
        );
        expect(router.state.location.pathname).toBe(PATHS.editor);
      });
    });

    describe("when a signed-out visitor opens the editor", () => {
      it("stays on the page while the account is asked for", () => {
        vi.stubEnv("VITE_EDITOR", "true");
        const { router, openEditor } = renderOpenEditor(false);

        openEditor();

        expect(router.state.location.pathname).toBe(PATHS.home);
      });
    });
  });

  describe("given a build without the editor", () => {
    it("asks for the account and goes nowhere", () => {
      vi.stubEnv("VITE_EDITOR", "");
      const { requireAuth, router, openEditor } = renderOpenEditor(true);

      openEditor();

      expect(requireAuth).toHaveBeenCalledTimes(1);
      expect(router.state.location.pathname).toBe(PATHS.home);
    });
  });
});
