import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, useLocation } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { listOwnedQuizzes } from "@/services/owner-quizzes/client/listOwnedQuizzes";
import type { AccountClient } from "@/types/auth";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";

import AccountRoute, { meta } from "./account._index";

vi.mock("@/services/owner-quizzes/client/listOwnedQuizzes", () => ({
  listOwnedQuizzes: vi.fn(),
}));

const list = vi.mocked(listOwnedQuizzes);

const SignInStandIn = () => {
  const { search } = useLocation();

  return <p>Logowanie {search}</p>;
};

const renderRoute = (client: AccountClient) => {
  const router = createMemoryRouter(
    [
      { path: "/account", element: <AccountRoute /> },
      { path: "/sign-in", element: <SignInStandIn /> },
    ],
    { initialEntries: ["/account"] },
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

describe("AccountRoute", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    list.mockReset();
  });

  describe("given the session is not known yet", () => {
    it("shows nothing", () => {
      const { container } = render(
        <I18nProvider i18n={i18n}>
          <AuthSessionProvider
            client={createFakeAuthClient({
              getSession: () => new Promise(() => undefined),
            })}
          >
            <RouterProvider
              router={createMemoryRouter([
                { path: "/", element: <AccountRoute /> },
              ])}
            />
          </AuthSessionProvider>
        </I18nProvider>,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given a signed-out visitor", () => {
    it("sends them to sign in, and back here after it", async () => {
      const router = renderRoute(createFakeAuthClient());

      expect(await screen.findByText(/Logowanie/)).toHaveTextContent(
        "?next=%2Faccount",
      );
      expect(router.state.location.pathname).toBe("/sign-in");
    });
  });

  describe("given a signed-in person in a build with the editor", () => {
    it("shows their account with the count of their quizzes", async () => {
      vi.stubEnv("VITE_EDITOR", "true");
      list.mockResolvedValue([{}, {}] as never);

      renderRoute(
        createFakeAuthClient({
          getSession: vi.fn().mockResolvedValue(createAuthAccount()),
        }),
      );

      expect(
        await screen.findByRole("heading", { level: 1, name: "Ala Nowak" }),
      ).toBeVisible();
      expect(await screen.findByText("2 quizy")).toBeVisible();
    });
  });

  describe("given a build without the editor", () => {
    it("shows no row of the quizzes and asks for none", async () => {
      vi.stubEnv("VITE_EDITOR", "");

      renderRoute(
        createFakeAuthClient({
          getSession: vi.fn().mockResolvedValue(createAuthAccount()),
        }),
      );

      expect(
        await screen.findByRole("heading", { level: 1, name: "Ala Nowak" }),
      ).toBeVisible();
      expect(screen.queryByText("Moje quizy")).not.toBeInTheDocument();
      expect(list).not.toHaveBeenCalled();
    });
  });
});

describe("meta of the account page", () => {
  const tags = meta({
    matches: [{ meta: getSiteMeta() }, { meta: [] }],
  } as unknown as Parameters<typeof meta>[0]);

  it("gives it its own title", () => {
    expect(tags).toContainEqual({ title: "Twoje konto | myPolitics" });
  });

  it("keeps it out of search engines", () => {
    expect(tags).toContainEqual({ name: "robots", content: "noindex" });
  });
});
