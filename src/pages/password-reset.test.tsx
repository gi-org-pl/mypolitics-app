import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";

import PasswordResetPage, { meta } from "./password-reset";

const renderPage = (entry: string) => {
  const router = createMemoryRouter(
    [{ path: "/password-reset", element: <PasswordResetPage /> }],
    { initialEntries: [entry] },
  );

  render(
    <I18nProvider i18n={i18n}>
      <AuthSessionProvider client={createFakeAuthClient()}>
        <RouterProvider router={router} />
      </AuthSessionProvider>
    </I18nProvider>,
  );

  return router;
};

describe("PasswordResetPage", () => {
  describe("given no token", () => {
    it("asks for the address", () => {
      renderPage("/password-reset");

      expect(
        screen.getByRole("heading", { level: 1, name: "Nie pamiętasz hasła?" }),
      ).toBeInTheDocument();
    });
  });

  describe("given the link of the e-mail", () => {
    it("asks for the new password and takes the token out of the address", async () => {
      const router = renderPage("/password-reset#token=t-1");

      expect(
        screen.getByRole("heading", { level: 1, name: "Ustaw nowe hasło" }),
      ).toBeInTheDocument();
      await vi.waitFor(() => expect(router.state.location.hash).toBe(""));
    });
  });
  describe("given the link of the e-mail opened while the page is open", () => {
    it("starts the card over with the new token", async () => {
      const router = renderPage("/password-reset");
      expect(
        screen.getByRole("heading", { level: 1, name: "Nie pamiętasz hasła?" }),
      ).toBeInTheDocument();

      await act(() => router.navigate("/password-reset#token=t-2"));

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: "Ustaw nowe hasło",
        }),
      ).toBeInTheDocument();
      await vi.waitFor(() => expect(router.state.location.hash).toBe(""));
    });
  });
});

describe("meta of the password reset page", () => {
  const tags = meta({
    matches: [{ meta: getSiteMeta() }, { meta: [] }],
  } as unknown as Parameters<typeof meta>[0]);

  it("gives it its own title and keeps it out of search engines", () => {
    expect(tags).toContainEqual({ title: "Nowe hasło | myPolitics" });
    expect(tags).toContainEqual({ name: "robots", content: "noindex" });
  });
});
