import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CategoryAdd } from "./CategoryAdd";

describe("<CategoryAdd />", () => {
  describe("when pressed", () => {
    it("adds a category", () => {
      const onAdd = vi.fn();

      renderWithI18n(<CategoryAdd onAdd={onAdd} />);
      fireEvent.click(screen.getByRole("button", { name: "Dodaj kategorię" }));

      expect(onAdd).toHaveBeenCalledTimes(1);
    });
  });
});
