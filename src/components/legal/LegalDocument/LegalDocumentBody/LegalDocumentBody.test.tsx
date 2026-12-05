import { fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { LegalDocumentBody } from "./LegalDocumentBody";
import { LEGAL_DOCUMENT_BODY_CLASS_NAME } from "./LegalDocumentBody.constants";

const HTML =
  '<h2 id="cele">Cele</h2><p>Tekst z <a href="/privacy">linkiem</a>.</p>';

const renderBody = (html: string) => {
  const router = createMemoryRouter(
    [
      { path: "/terms", element: <LegalDocumentBody html={html} /> },
      { path: "*", element: <p>Inna strona</p> },
    ],
    { initialEntries: ["/terms"] },
  );
  const view = render(<RouterProvider router={router} />);

  return { router, ...view };
};

describe("<LegalDocumentBody />", () => {
  describe("given the HTML of a document", () => {
    it("renders its elements as they are, anchors included", () => {
      renderBody(HTML);

      expect(
        screen.getByRole("heading", { level: 2, name: "Cele" }),
      ).toHaveAttribute("id", "cele");
      expect(screen.getByRole("link", { name: "linkiem" })).toHaveAttribute(
        "href",
        "/privacy",
      );
    });

    it("styles the text from its container", () => {
      const { container } = renderBody("<p>Tekst</p>");

      expect(container.firstElementChild).toHaveClass(
        ...LEGAL_DOCUMENT_BODY_CLASS_NAME.split(" "),
      );
    });
  });

  describe("when a link to a page of the app is clicked", () => {
    it("opens the page inside the app", () => {
      const { router } = renderBody(HTML);

      fireEvent.click(screen.getByRole("link", { name: "linkiem" }));

      expect(router.state.location.pathname).toBe("/privacy");
    });
  });
});
