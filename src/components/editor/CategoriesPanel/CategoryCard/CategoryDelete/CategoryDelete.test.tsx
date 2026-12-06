import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CategoryDelete } from "./CategoryDelete";

describe("<CategoryDelete />", () => {
  describe("when pressed", () => {
    it("asks to delete the category it names", () => {
      const onDelete = vi.fn();

      renderWithI18n(<CategoryDelete name="Transport" onDelete={onDelete} />);
      fireEvent.click(
        screen.getByRole("button", { name: "Usuń kategorię: Transport" }),
      );

      expect(onDelete).toHaveBeenCalledTimes(1);
    });
  });
});
