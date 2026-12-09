import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesToolbar } from "./MyQuizzesToolbar";

describe("<MyQuizzesToolbar />", () => {
  describe("given counts with no quiz waiting", () => {
    it("offers everything and only the statuses there are, then the sort", () => {
      const onFilterChange = vi.fn();

      renderWithI18n(
        <MyQuizzesToolbar
          counts={{
            all: 5,
            returned: 1,
            draft: 2,
            "in-review": 0,
            published: 2,
            rejected: 0,
            removed: 0,
            replaced: 0,
          }}
          filter="all"
          sort="status"
          onFilterChange={onFilterChange}
          onSortChange={vi.fn()}
        />,
      );

      const filters = screen.getByRole("group", { name: "Pokaż quizy" });

      expect(
        within(filters)
          .getAllByRole("button")
          .map((pill) => pill.textContent),
      ).toEqual(["Wszystkie 5", "Do poprawy 1", "Szkice 2", "Opublikowane 2"]);
      expect(
        screen.getByRole("button", { name: /Sortuj/ }),
      ).toBeInTheDocument();

      fireEvent.click(within(filters).getByRole("button", { name: /Szkice/ }));
      expect(onFilterChange).toHaveBeenCalledWith("draft");
    });
  });
});
