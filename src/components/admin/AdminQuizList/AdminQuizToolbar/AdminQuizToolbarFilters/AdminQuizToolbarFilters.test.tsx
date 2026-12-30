import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizToolbarFilters } from "./AdminQuizToolbarFilters";

describe("<AdminQuizToolbarFilters />", () => {
  describe("given chosen options", () => {
    it("counts them, and closes the sheet back to its button when done", () => {
      renderWithI18n(
        <AdminQuizToolbarFilters
          filters={{
            ...DEFAULT_ADMIN_QUIZ_FILTERS,
            topics: ["history"],
            gaps: ["address"],
          }}
          groups={{
            gaps: [],
            topics: [],
            specialTags: [],
            types: [],
            sorts: [],
          }}
          resultCount={2}
          onChange={vi.fn()}
        />,
      );
      const button = screen.getByRole("button", { name: "Filtry, wybrane: 2" });

      fireEvent.click(button);
      fireEvent.click(screen.getByRole("button", { name: "Pokaż 2 quizy" }));

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(button).toHaveFocus();
    });
  });
});
