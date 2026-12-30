import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { REVIEWED_AUTHORS } from "@/utils/admin/quizzes/reviewedQuizzes.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizAuthors } from "./AdminQuizAuthors";

describe("<AdminQuizAuthors />", () => {
  describe("given several authors", () => {
    it("lists every one of them", () => {
      renderWithI18n(<AdminQuizAuthors authors={REVIEWED_AUTHORS} />);

      const authors = within(
        screen.getByRole("list", { name: "Autorzy" }),
      ).getAllByRole("listitem");

      expect(authors).toHaveLength(REVIEWED_AUTHORS.length);
      expect(authors[1]).toHaveTextContent("Alicja Nowak");
    });
  });

  describe("given none", () => {
    it("says so", () => {
      renderWithI18n(<AdminQuizAuthors authors={[]} />);

      expect(screen.getByText("Brak autorów")).toBeVisible();
      expect(screen.queryByRole("list")).toBeNull();
    });
  });
});
