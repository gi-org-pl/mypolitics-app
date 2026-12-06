import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";

import VerifyEmailPage, { meta } from "./account.verify";

const renderPage = (entry: string) => {
  const router = createMemoryRouter(
    [{ path: "/account/verify", element: <VerifyEmailPage /> }],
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

describe("VerifyEmailPage", () => {
  describe("given the link of the e-mail", () => {
    it("asks for the password and takes the token out of the address", async () => {
      const router = renderPage("/account/verify#token=t-1");

      expect(
        screen.getByRole("heading", { level: 1, name: "Potwierdź adres" }),
      ).toBeInTheDocument();
      await vi.waitFor(() => expect(router.state.location.hash).toBe(""));
    });
  });

  describe("given no token", () => {
    it("offers a new link", () => {
      renderPage("/account/verify");

      expect(
        screen.getByRole("heading", {
          level: 1,
          name: "Link przestał działać",
        }),
      ).toBeInTheDocument();
    });
  });
  describe("given the link of the e-mail opened while the page is open", () => {
    it("starts the card over with the new token", async () => {
      const router = renderPage("/account/verify");
      expect(
        screen.getByRole("heading", {
          level: 1,
          name: "Link przestał działać",
        }),
      ).toBeInTheDocument();

      await act(() => router.navigate("/account/verify#token=t-2"));

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: "Potwierdź adres",
        }),
      ).toBeInTheDocument();
      await vi.waitFor(() => expect(router.state.location.hash).toBe(""));
    });
  });
});

describe("meta of the confirmation page", () => {
  const tags = meta({
    matches: [{ meta: getSiteMeta() }, { meta: [] }],
  } as unknown as Parameters<typeof meta>[0]);

  it("gives it its own title and keeps it out of search engines", () => {
    expect(tags).toContainEqual({
      title: "Potwierdź adres e-mail | myPolitics",
    });
    expect(tags).toContainEqual({ name: "robots", content: "noindex" });
  });
});
