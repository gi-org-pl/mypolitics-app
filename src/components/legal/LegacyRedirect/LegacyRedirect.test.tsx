import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";

import { LegacyRedirect } from "./LegacyRedirect";

const renderAt = (address: string) => {
  const router = createMemoryRouter(
    [
      { path: "/rules", element: <LegacyRedirect /> },
      { path: "/rules.pdf", element: <LegacyRedirect /> },
      { path: "/gdpr.pdf", element: <LegacyRedirect /> },
      { path: "/old", element: <LegacyRedirect /> },
      { path: "*", element: <p>Strona docelowa</p> },
    ],
    { initialEntries: ["/", address], initialIndex: 1 },
  );

  render(<RouterProvider router={router} />);

  return router;
};

describe("<LegacyRedirect />", () => {
  describe.each([
    ["/rules", PATHS.terms],
    ["/rules.pdf", PATHS.terms],
    ["/gdpr.pdf", PATHS.gdpr],
  ])("given the legacy address %s", (address, target) => {
    it(`opens ${target} instead`, async () => {
      const router = renderAt(address);

      expect(await screen.findByText("Strona docelowa")).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(target);
    });

    it("replaces the visit, so going back skips the old address", async () => {
      const router = renderAt(address);

      await screen.findByText("Strona docelowa");

      expect(router.state.historyAction).toBe("REPLACE");
    });
  });

  describe("given a legacy address with a trailing slash", () => {
    it("opens the page that replaced it", async () => {
      const router = renderAt("/rules/");

      expect(await screen.findByText("Strona docelowa")).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(PATHS.terms);
    });
  });

  describe("given an address the map does not know", () => {
    it("leads home", async () => {
      const router = renderAt("/old");

      await screen.findByText("Strona docelowa");

      expect(router.state.location.pathname).toBe(PATHS.home);
    });
  });
});
