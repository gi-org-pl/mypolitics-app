import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { getSiteMeta } from "@/utils/document/getSiteMeta";

import LegacySignInPage, { meta } from "./login";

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

  describe("meta", () => {
    it("names /sign-in as the address and keeps it out of the index", () => {
      const tags = meta({
        matches: [{ meta: getSiteMeta() }, { meta: [] }],
      } as unknown as Parameters<typeof meta>[0]);

      expect(tags).toContainEqual({
        tagName: "link",
        rel: "canonical",
        href: "https://mypolitics.pl/sign-in",
      });
      expect(tags).toContainEqual(expect.objectContaining({ name: "robots" }));
    });
  });
});
