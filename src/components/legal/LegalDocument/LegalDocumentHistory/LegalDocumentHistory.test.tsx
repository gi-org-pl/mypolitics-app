import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { LegalDocumentHistory } from "./LegalDocumentHistory";

describe("<LegalDocumentHistory />", () => {
  describe("given the versions of a document", () => {
    it("is a section named by its heading", () => {
      renderWithI18n(
        <LegalDocumentHistory
          history={[{ version: "1.0", date: "2023-09-17", note: "Pierwsza." }]}
        />,
      );

      expect(
        screen.getByRole("region", { name: "Historia wersji" }),
      ).toBeInTheDocument();
    });

    it("lists them in the order given", () => {
      renderWithI18n(
        <LegalDocumentHistory
          history={[
            { version: "1.1", date: "2026-12-05", note: "Druga." },
            { version: "1.0", date: "2023-09-17", note: "Pierwsza." },
          ]}
        />,
      );

      expect(
        within(screen.getByRole("list"))
          .getAllByRole("listitem")
          .map((item) => item.textContent),
      ).toEqual([
        "Wersja 1.1 z 5 grudnia 2026 Druga.",
        "Wersja 1.0 z 17 września 2023 Pierwsza.",
      ]);
    });
  });
});
