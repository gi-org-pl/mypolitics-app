import { fireEvent, screen } from "@testing-library/react";
import { useEffect } from "react";
import {
  createMemoryRouter,
  RouterProvider,
  useOutletContext,
} from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ACCOUNT } from "@/services/auth/utils/account/readAccount.fixtures";
import type { AdminAccess, AdminOutletContext } from "@/types/admin";
import type { Account } from "@/types/auth";
import { useAdminAccess } from "@/utils/admin/access/useAdminAccess";
import { peekSignInReturn } from "@/utils/auth/signInReturn";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import AdminLayout, { meta } from "./admin";

vi.mock("@/utils/admin/access/useAdminAccess");

// Fictional moderators signed in with Google.
const ADMIN: Account = {
  ...ACCOUNT,
  signedInWith: "google",
  roles: ["CREATOR", "ADMIN"],
};
const REVIEWER: Account = { ...ADMIN, roles: ["CREATOR", "REVIEWER"] };

const answer = (access: AdminAccess, refuse = vi.fn()) =>
  vi.mocked(useAdminAccess).mockReturnValue({
    access,
    retry: vi.fn(),
    refuse,
  });

// A part of the panel whose request the API refused.
const RefusedPart = () => {
  const { onRefusal } = useOutletContext<AdminOutletContext>();

  useEffect(() => onRefusal("forbidden"), [onRefusal]);

  return <p>Lista odmówiona</p>;
};

// A part of the panel that shows who the admin is.
const OwnPart = () => {
  const { account } = useOutletContext<AdminOutletContext>();

  return <p>Konto {account?.email}</p>;
};

const renderAt = (address: string) => {
  const router = createMemoryRouter(
    [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          { path: "quizzes", element: <p>Lista quizów</p> },
          { path: "quizzes/:surveyId/editor", element: <p>Treść quizu</p> },
          { path: "statistics", element: <p>Liczby</p> },
          { path: "accounts", element: <p>Lista kont</p> },
          { path: "refused", element: <RefusedPart /> },
          { path: "own", element: <OwnPart /> },
        ],
      },
      { path: "/sign-in", element: <p>Logowanie</p> },
    ],
    { initialEntries: [address] },
  );
  renderWithI18n(<RouterProvider router={router} />);

  return router;
};

describe("the /admin layout", () => {
  describe("given an admin signed in with Google", () => {
    beforeEach(() => {
      answer({ status: "granted", account: ADMIN });
    });

    it("shows the panel with the tab of the address", () => {
      renderAt("/admin/quizzes");

      expect(screen.getByRole("tab", { name: "Quizy" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
      expect(screen.getByText("Lista quizów")).toBeInTheDocument();
    });

    it("opens the accounts from their tab", async () => {
      const router = renderAt("/admin/quizzes");

      fireEvent.mouseDown(screen.getByRole("tab", { name: "Konta" }));
      fireEvent.click(screen.getByRole("tab", { name: "Konta" }));

      expect(await screen.findByText("Lista kont")).toBeInTheDocument();
      expect(router.state.location.pathname).toBe("/admin/accounts");
    });

    it("opens the statistics from their tab", async () => {
      const router = renderAt("/admin/quizzes");

      fireEvent.mouseDown(screen.getByRole("tab", { name: "Statystyki" }));
      fireEvent.click(screen.getByRole("tab", { name: "Statystyki" }));

      expect(await screen.findByText("Liczby")).toBeInTheDocument();
      expect(router.state.location.pathname).toBe("/admin/statistics");
    });

    it("opens the quizzes from their tab", async () => {
      const router = renderAt("/admin/accounts");

      fireEvent.mouseDown(screen.getByRole("tab", { name: "Quizy" }));
      fireEvent.click(screen.getByRole("tab", { name: "Quizy" }));

      expect(await screen.findByText("Lista quizów")).toBeInTheDocument();
      expect(router.state.location.pathname).toBe("/admin/quizzes");
    });

    it("tells the part who the admin is", () => {
      renderAt("/admin/own");

      expect(screen.getByText(`Konto ${ADMIN.email}`)).toBeInTheDocument();
    });

    it("opens the accounts at their address", () => {
      renderAt("/admin/accounts");

      expect(screen.getByText("Lista kont")).toBeInTheDocument();
    });
  });

  describe("given a reviewer who is not an admin, signed in with Google", () => {
    beforeEach(() => {
      answer({ status: "granted", account: REVIEWER });
    });

    it("shows the quizzes, with no tab of the accounts", () => {
      renderAt("/admin/quizzes");

      expect(
        screen.getByRole("heading", { level: 1, name: "Moderacja" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Lista quizów")).toBeInTheDocument();
      expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
        "Quizy",
        "Statystyki",
      ]);
    });

    it("opens the statistics at their address", () => {
      renderAt("/admin/statistics");

      expect(screen.getByText("Liczby")).toBeInTheDocument();
    });

    it("leads an address of the accounts to the quizzes", async () => {
      const router = renderAt("/admin/accounts");

      expect(await screen.findByText("Lista quizów")).toBeInTheDocument();
      expect(screen.queryByText("Lista kont")).not.toBeInTheDocument();
      expect(router.state.location.pathname).toBe("/admin/quizzes");
    });

    it("shows the content of a quiz without the frame of the panel", () => {
      renderAt("/admin/quizzes/s1/editor");

      expect(screen.getByText("Treść quizu")).toBeInTheDocument();
      expect(
        screen.queryByRole("heading", { name: "Moderacja" }),
      ).not.toBeInTheDocument();
    });

    it("tells the part who the reviewer is", () => {
      renderAt("/admin/own");

      expect(screen.getByText(`Konto ${REVIEWER.email}`)).toBeInTheDocument();
    });
  });

  describe("when a request of the panel is refused", () => {
    it("hands the refusal to the guard", () => {
      const refuse = vi.fn();

      answer({ status: "granted", account: ADMIN }, refuse);
      renderAt("/admin/refused");

      expect(refuse).toHaveBeenCalledWith("forbidden");
    });
  });

  describe("given no session", () => {
    it("sends the person to sign in, and back here after", () => {
      answer({ status: "signed-out" });
      const router = renderAt("/admin/quizzes?status=draft");

      expect(screen.getByText("Logowanie")).toBeInTheDocument();
      expect(router.state.location.search).toBe(
        `?next=${encodeURIComponent("/admin/quizzes?status=draft")}`,
      );
    });
  });

  describe("given an admin signed in with a password", () => {
    const assign = vi.fn();

    beforeEach(() => {
      answer({ status: "google-required" });
      vi.stubGlobal("location", { ...window.location, assign });
    });

    afterEach(() => {
      vi.unstubAllGlobals();
      sessionStorage.clear();
    });

    it("goes to Google at the API and remembers the page to come back to", () => {
      renderAt("/admin/quizzes?status=draft");

      fireEvent.click(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      );

      expect(assign).toHaveBeenCalledWith(
        expect.stringMatching(/\/v1\/session\/google\?language=pl$/),
      );
      expect(peekSignInReturn()).toBe("/admin/quizzes?status=draft");
      expect(screen.queryByText("Lista quizów")).not.toBeInTheDocument();
    });
  });
});

describe("meta()", () => {
  it("names the panel and keeps it out of search engines", () => {
    const tags = meta({ matches: [] } as unknown as Parameters<typeof meta>[0]);

    expect(tags).toContainEqual({ title: "Moderacja | myPolitics" });
    expect(tags).toContainEqual({ name: "robots", content: "noindex" });
  });
});
