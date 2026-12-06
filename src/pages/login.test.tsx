import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import LegacySignInPage from "./login";

describe("LegacySignInPage", () => {
  describe("given the old address with a next page", () => {
    it("goes on to /sign-in with the same query, replacing the visit", async () => {
      const router = createMemoryRouter(
        [
          { path: "/login", element: <LegacySignInPage /> },
          { path: "/sign-in", element: <p>Logowanie</p> },
        ],
        { initialEntries: ["/login?next=%2Feditor#top"] },
      );

      render(<RouterProvider router={router} />);

      expect(await screen.findByText("Logowanie")).toBeInTheDocument();
      expect(router.state.location).toMatchObject({
        pathname: "/sign-in",
        search: "?next=%2Feditor",
        hash: "#top",
      });
      expect(router.state.historyAction).toBe("REPLACE");
    });
  });
});
