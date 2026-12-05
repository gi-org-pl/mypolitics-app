import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";

import RulesPage from "./rules";

describe("<RulesPage />", () => {
  describe("given the legacy address /rules", () => {
    it("opens the page that replaced it", async () => {
      const router = createMemoryRouter(
        [
          { path: "/rules", element: <RulesPage /> },
          { path: "*", element: <p>Strona docelowa</p> },
        ],
        { initialEntries: ["/rules"] },
      );

      render(<RouterProvider router={router} />);

      expect(await screen.findByText("Strona docelowa")).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(PATHS.terms);
    });
  });
});
