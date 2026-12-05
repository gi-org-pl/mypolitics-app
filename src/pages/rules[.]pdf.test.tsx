import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";

import RulesPdfPage from "./rules[.]pdf";

describe("<RulesPdfPage />", () => {
  describe("given the legacy address /rules.pdf", () => {
    it("opens the page that replaced it", async () => {
      const router = createMemoryRouter(
        [
          { path: "/rules.pdf", element: <RulesPdfPage /> },
          { path: "*", element: <p>Strona docelowa</p> },
        ],
        { initialEntries: ["/rules.pdf"] },
      );

      render(<RouterProvider router={router} />);

      expect(await screen.findByText("Strona docelowa")).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(PATHS.terms);
    });
  });
});
