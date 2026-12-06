import { fireEvent, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ACCOUNT } from "@/services/auth/utils/account/readAccount.fixtures";
import type { AdminAccess } from "@/types/admin";
import { useAdminAccess } from "@/utils/admin/access/useAdminAccess";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import AdminLayout, { meta } from "./admin";

vi.mock("@/utils/admin/access/useAdminAccess");

const answer = (access: AdminAccess) =>
  vi.mocked(useAdminAccess).mockReturnValue({ access, retry: vi.fn() });

const renderAt = (address: string) => {
  const router = createMemoryRouter(
    [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          { path: "quizzes", element: <p>Lista quizów</p> },
          { path: "accounts", element: <p>Lista kont</p> },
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
      answer({ status: "granted", account: ACCOUNT });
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
    });

    it("goes to Google at the API", () => {
      renderAt("/admin/quizzes");

      fireEvent.click(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      );

      expect(assign).toHaveBeenCalledWith(
        expect.stringMatching(/\/v1\/session\/google\?language=pl$/),
      );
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
