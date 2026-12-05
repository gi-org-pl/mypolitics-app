import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { LegalDocumentHistoryEntry } from "./LegalDocumentHistoryEntry";

describe("<LegalDocumentHistoryEntry />", () => {
  describe("given a version", () => {
    it("shows its number and date in bold, then what changed", () => {
      renderWithI18n(
        <ul>
          <LegalDocumentHistoryEntry
            version="1.0"
            date="2023-09-17"
            note="Treść przeniesiona bez zmian."
          />
        </ul>,
      );

      expect(screen.getByRole("listitem")).toHaveTextContent(
        "Wersja 1.0 z 17 września 2023 Treść przeniesiona bez zmian.",
      );
      expect(screen.getByText("Wersja 1.0 z 17 września 2023")).toHaveClass(
        "font-bold",
      );
    });
  });
});
