import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LegalDocumentHeaderField } from "./LegalDocumentHeaderField";

describe("<LegalDocumentHeaderField />", () => {
  describe("given a fact about the document", () => {
    it("names it as a term and gives its value in bold", () => {
      render(
        <dl>
          <LegalDocumentHeaderField term="Wersja" value="1.0" />
        </dl>,
      );

      expect(screen.getByRole("term")).toHaveTextContent("Wersja");
      expect(screen.getByRole("definition")).toHaveTextContent("1.0");
      expect(screen.getByRole("definition")).toHaveClass("font-bold");
    });
  });
});
