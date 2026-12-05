import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";

import PrivacyPdfPage from "./privacy[.]pdf";

describe("<PrivacyPdfPage />", () => {
  describe("given the legacy address /privacy.pdf", () => {
    it("opens the page that replaced it", async () => {
      const router = createMemoryRouter(
        [
          { path: "/privacy.pdf", element: <PrivacyPdfPage /> },
          { path: "*", element: <p>Strona docelowa</p> },
        ],
        { initialEntries: ["/privacy.pdf"] },
      );

      render(<RouterProvider router={router} />);

      expect(await screen.findByText("Strona docelowa")).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(PATHS.privacy);
    });
  });
});
