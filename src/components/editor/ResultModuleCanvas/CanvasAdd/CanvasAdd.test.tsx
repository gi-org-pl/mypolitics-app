import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CanvasAdd } from "./CanvasAdd";

describe("<CanvasAdd />", () => {
  describe("when pressed", () => {
    it("adds a module, and is there only on a phone", () => {
      const onAdd = vi.fn();

      renderWithI18n(<CanvasAdd onAdd={onAdd} />);

      const button = screen.getByRole("button", { name: "Dodaj moduł" });

      fireEvent.click(button);

      expect(onAdd).toHaveBeenCalledTimes(1);
      expect(button.className).toContain("md:hidden");
    });
  });
});
