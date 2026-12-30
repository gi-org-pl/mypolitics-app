import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminQuizSort } from "@/types/admin-quizzes";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizSortButton } from "./AdminQuizSortButton";

const renderButton = (sort: AdminQuizSort) => {
  const onSortChange = vi.fn();

  renderWithI18n(
    <AdminQuizSortButton
      label="Dodano"
      orders={["newest", "oldest"]}
      sort={sort}
      onSortChange={onSortChange}
    />,
  );

  return onSortChange;
};

describe("AdminQuizSortButton", () => {
  describe("given a list in another order", () => {
    it("asks for the first order of the column", () => {
      const onSortChange = renderButton("title");

      fireEvent.click(screen.getByRole("button", { name: "Dodano" }));

      expect(onSortChange).toHaveBeenCalledWith("newest");
    });
  });

  describe("given a list in the order of the column", () => {
    it("names the order and reverses it", () => {
      const onSortChange = renderButton("newest");

      fireEvent.click(
        screen.getByRole("button", { name: "Dodano: Najnowsze" }),
      );

      expect(onSortChange).toHaveBeenCalledWith("oldest");
    });
  });

  describe("given the reversed order", () => {
    it("goes back to the first one", () => {
      const onSortChange = renderButton("oldest");

      fireEvent.click(
        screen.getByRole("button", { name: "Dodano: Najstarsze" }),
      );

      expect(onSortChange).toHaveBeenCalledWith("newest");
    });
  });
});
