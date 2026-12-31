import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, Link, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import type { Account, AccountClient } from "@/types/auth";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import {
  peekSignInReturn,
  rememberSignInReturn,
} from "@/utils/auth/signInReturn";
import { useAuthSession } from "@/utils/auth/useAuthSession";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { goToUrl } from "@/utils/url/goToUrl";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";

import SignInPage, { meta } from "./sign-in";

vi.mock("@/utils/url/goToUrl", () => ({ goToUrl: vi.fn() }));

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

const HEADING = "Zaloguj się";

// A page of the app with a link to /sign-in, named by the session the app
// holds.
const SignInLink = () => (
  <Link to="/sign-in">{useAuthSession().session.status}</Link>
);

// The page at /sign-in next to a stand-in for the page it sends people to.
const renderPage = (client: AccountClient, entry = "/sign-in") => {
  const router = createMemoryRouter(
    [
      { path: "/sign-in", element: <SignInPage /> },
      { path: "/", element: <p>Strona główna</p> },
      { path: "/quizzes/:quizSlug", element: <p>Strona quizu</p> },
      { path: "/account", element: <SignInLink /> },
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

const signedOut = (overrides: Partial<AccountClient> = {}) =>
  createFakeAuthClient(overrides);

const signedIn = (account: Account = createAuthAccount()) =>
  createFakeAuthClient({ getSession: vi.fn().mockResolvedValue(account) });

describe("SignInPage", () => {
  beforeEach(() => {
    mockResizeObserver();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    sessionStorage.clear();
  });

  describe("given a signed-out visitor", () => {
    it("shows the sign-in card as the page's heading", async () => {
      renderPage(signedOut());

      expect(
        await screen.findByRole("heading", { level: 1, name: HEADING }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Stwórz własny quiz na myPolitics!"),
      ).toBeInTheDocument();
    });

    it("leaves for Google from the API", async () => {
      renderPage(
        signedOut({
          getGoogleSignInUrl: vi.fn().mockReturnValue("https://api.test/g"),
        }),
        "/sign-in?next=%2F",
      );

      fireEvent.click(
        await screen.findByRole("button", { name: "Kontynuuj z Google" }),
      );

      expect(goToUrl).toHaveBeenCalledWith("https://api.test/g");
    });
  });

  describe("given the API sent a failed Google sign-in back", () => {
    it("says why on the card and takes the code out of the address", async () => {
      const router = renderPage(signedOut(), "/sign-in#error=google_cancelled");

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Logowanie przerwane",
      );
      expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith(
        "sign_in_failed",
        { method: "google", reason: "cancelled" },
      );
      await vi.waitFor(() => expect(router.state.location.hash).toBe(""));
    });

    it("asks for the declarations of a new account when Google needs them", async () => {
      const router = renderPage(signedOut(), "/sign-in#error=terms_required");

      expect(
        await screen.findByRole("heading", { level: 1, name: "Prawie gotowe" }),
      ).toBeInTheDocument();
      await vi.waitFor(() => expect(router.state.location.hash).toBe(""));
    });

    it("goes on to the page a Google sign-in left in the tab once signed in", async () => {
      rememberSignInReturn("/quizzes/mypolitics");

      renderPage(signedIn(), "/sign-in");

      expect(await screen.findByText("Strona quizu")).toBeInTheDocument();
      expect(peekSignInReturn()).toBeUndefined();
    });
  });

  describe("given Google sent the person back with an error", () => {
    it("forgets the page a Google sign-in remembered", async () => {
      rememberSignInReturn("/quizzes/mypolitics");

      renderPage(signedOut(), "/sign-in#error=google_cancelled");

      expect(await screen.findByRole("alert")).toBeInTheDocument();
      expect(peekSignInReturn()).toBeUndefined();
    });
  });

  describe("given a signed-in person", () => {
    it("sends them to next at once, replacing the sign-in page", async () => {
      const router = renderPage(signedIn(), "/sign-in?next=%2Fquizzes%2Fx");

      expect(await screen.findByText("Strona quizu")).toBeInTheDocument();
      expect(router.state.historyAction).toBe("REPLACE");
    });

    it("shows the card when the session ended since the app read it", async () => {
      const getSession = vi
        .fn<AccountClient["getSession"]>()
        .mockResolvedValueOnce(createAuthAccount())
        .mockResolvedValue(null);
      renderPage(createFakeAuthClient({ getSession }), "/account");

      fireEvent.click(await screen.findByRole("link", { name: "signed-in" }));

      expect(
        await screen.findByRole("heading", { level: 1, name: HEADING }),
      ).toBeInTheDocument();
      expect(getSession).toHaveBeenCalledTimes(2);
    });

    it("sends them home when next leaves the app", async () => {
      renderPage(signedIn(), "/sign-in?next=https%3A%2F%2Fexample.com");

      expect(await screen.findByText("Strona główna")).toBeInTheDocument();
    });
  });

  describe("given the session is not known yet", () => {
    it("shows nothing", () => {
      renderPage(
        createFakeAuthClient({
          getSession: () => new Promise<Account | null>(() => undefined),
        }),
      );

      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    });
  });
});

describe("meta of the sign-in page", () => {
  const tags = meta({
    matches: [{ meta: getSiteMeta() }, { meta: [] }],
  } as unknown as Parameters<typeof meta>[0]);

  it("gives it its own title", () => {
    expect(tags).toContainEqual({ title: "Zaloguj się | myPolitics" });
  });

  it("gives its address without the query as the canonical one", () => {
    expect(tags).toContainEqual({
      tagName: "link",
      rel: "canonical",
      href: "https://mypolitics.pl/sign-in",
    });
  });

  it("asks search engines not to index it", () => {
    expect(tags).toContainEqual({ name: "robots", content: "noindex" });
  });
});

describe("structured data of the sign-in page", () => {
  it("has none", () => {
    const tags = meta({
      matches: [{ meta: getSiteMeta() }, { meta: [] }],
    } as unknown as Parameters<typeof meta>[0]);

    expect(tags.some((tag) => "script:ld+json" in tag)).toBe(false);
  });
});
