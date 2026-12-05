import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";

import GdprPdfPage from "./gdpr[.]pdf";

describe("<GdprPdfPage />", () => {
  describe("given the legacy address /gdpr.pdf", () => {
    it("opens the page that replaced it", async () => {
      const router = createMemoryRouter(
        [
          { path: "/gdpr.pdf", element: <GdprPdfPage /> },
          { path: "*", element: <p>Strona docelowa</p> },
        ],
        { initialEntries: ["/gdpr.pdf"] },
      );

      render(<RouterProvider router={router} />);

      expect(await screen.findByText("Strona docelowa")).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(PATHS.gdpr);
    });
  });
});
