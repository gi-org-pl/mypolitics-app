import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LegalDocumentBody } from "./LegalDocumentBody";
import { LEGAL_DOCUMENT_BODY_CLASS_NAME } from "./LegalDocumentBody.constants";

const HTML =
  '<h2 id="cele">Cele</h2><p>Tekst z <a href="/privacy">linkiem</a>.</p>';

describe("<LegalDocumentBody />", () => {
  describe("given the HTML of a document", () => {
    it("renders its elements as they are, anchors included", () => {
      render(<LegalDocumentBody html={HTML} />);

      expect(
        screen.getByRole("heading", { level: 2, name: "Cele" }),
      ).toHaveAttribute("id", "cele");
      expect(screen.getByRole("link", { name: "linkiem" })).toHaveAttribute(
        "href",
        "/privacy",
      );
    });

    it("styles the text from its container", () => {
      const { container } = render(<LegalDocumentBody html="<p>Tekst</p>" />);

      expect(container.firstElementChild).toHaveClass(
        ...LEGAL_DOCUMENT_BODY_CLASS_NAME.split(" "),
      );
    });
  });
});
