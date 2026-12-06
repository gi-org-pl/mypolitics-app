import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorDraftMissing } from "./EditorDraftMissing";

describe("<EditorDraftMissing />", () => {
  describe.each([
    ["not-found", "Nie ma takiego szkicu", /w przeglądarce, w której powstały/],
    [
      "unreadable",
      "Tego szkicu nie da się otworzyć",
      /nowsza wersja aplikacji/,
    ],
  ] as const)("given a draft that is %s", (reason, heading, text) => {
    it("says why and leads to the author's quizzes", () => {
      renderWithI18n(
        <MemoryRouter>
          <EditorDraftMissing reason={reason} />
        </MemoryRouter>,
      );

      expect(screen.getByRole("heading", { name: heading })).toBeVisible();
      expect(screen.getByText(text)).toBeVisible();
      expect(screen.getByRole("link", { name: "Moje quizy" })).toHaveAttribute(
        "href",
        "/editor",
      );
    });
  });
});
