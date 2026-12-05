import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ImageDropMessage } from "./ImageDropMessage";

describe("<ImageDropMessage />", () => {
  describe("given each kind of error", () => {
    it("says what was wrong, with what was found", () => {
      const cases = [
        [{ code: "type" }, "Ten format pliku nie pasuje."],
        [
          { code: "size", bytes: 4 * 1024 * 1024 },
          "Ten plik ma 4 MB. Wybierz mniejszy.",
        ],
        [
          { code: "dimensions", width: 800, height: 600 },
          "Ten obraz ma 800 × 600 px.",
        ],
        [{ code: "unreadable" }, "Nie udało się odczytać obrazu."],
      ] as const;

      for (const [error, text] of cases) {
        const { unmount } = renderWithI18n(
          <ImageDropMessage id="e" error={error} />,
        );

        expect(screen.getByRole("alert").textContent).toBe(text);
        unmount();
      }
    });
  });
});
