import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import type { AccountClient } from "@/types/auth";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";

import SignUpPage, { meta } from "./sign-up";

const renderPage = (client: AccountClient, entry = "/sign-up") => {
  const router = createMemoryRouter(
    [
      { path: "/sign-up", element: <SignUpPage /> },
      { path: "/sign-in", element: <p>Logowanie</p> },
      { path: "/", element: <p>Strona główna</p> },
      { path: "/editor", element: <p>Edytor</p> },
    ],
    { initialEntries: [entry] },
  );

  render(
    <I18nProvider i18n={i18n}>
      <AuthSessionProvider client={client}>
        <RouterProvider router={router} />
      </AuthSessionProvider>
    </I18nProvider>,
  );

  return router;
};

const fillIn = async () => {
  fireEvent.change(
    await screen.findByLabelText("Jak mamy się do Ciebie zwracać?"),
    { target: { value: "Ala" } },
  );
  fireEvent.change(screen.getByLabelText("E-mail"), {
    target: { value: "ala.nowak@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Hasło"), {
    target: { value: "a-long-password" },
  });
  fireEvent.click(screen.getByRole("checkbox", { name: /16 lat/ }));
  fireEvent.click(screen.getByRole("checkbox", { name: /Akceptuję/ }));
};

describe("SignUpPage", () => {
  beforeEach(() => {
    mockResizeObserver();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a signed-out visitor", () => {
    it("shows the registration card as the page's heading", async () => {
      renderPage(createFakeAuthClient());

      expect(
        await screen.findByRole("heading", { level: 1, name: "Załóż konto" }),
      ).toBeInTheDocument();
    });

    it("leads back to the sign-in with the same next page", async () => {
      renderPage(createFakeAuthClient(), "/sign-up?next=%2Feditor");

      expect(
        await screen.findByRole("link", { name: "Zaloguj się" }),
      ).toHaveAttribute("href", "/sign-in?next=%2Feditor");
    });
  });

  describe("when the API accepts the registration", () => {
    it("says where the link went", async () => {
      const client = createFakeAuthClient({
        register: vi.fn().mockResolvedValue({ kind: "accepted" }),
      });
      renderPage(client);

      await fillIn();
      fireEvent.click(screen.getByRole("button", { name: "Załóż konto" }));

      expect(
        await screen.findByRole("heading", { name: "Sprawdź e-mail" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          "Wysłaliśmy link na ala.nowak@example.com. Kliknij go w ciągu 24 godzin, żeby potwierdzić swój adres e-mail.",
        ),
      ).toBeInTheDocument();
    });
  });

  describe("given a signed-in person", () => {
    it("sends them to next at once", async () => {
      const client = createFakeAuthClient({
        getSession: vi.fn().mockResolvedValue(createAuthAccount()),
      });
      renderPage(client, "/sign-up?next=%2Feditor");

      expect(await screen.findByText("Edytor")).toBeInTheDocument();
    });
  });
});

describe("meta of the registration page", () => {
  const tags = meta({
    matches: [{ meta: getSiteMeta() }, { meta: [] }],
  } as unknown as Parameters<typeof meta>[0]);

  it("gives it its own title", () => {
    expect(tags).toContainEqual({ title: "Załóż konto | myPolitics" });
  });

  it("keeps it out of search engines", () => {
    expect(tags).toContainEqual({ name: "robots", content: "noindex" });
  });
});
