import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { LanguageAdd } from "./LanguageAdd";

describe("<LanguageAdd />", () => {
  describe("when it is opened", () => {
    it("offers the given languages, each with its flag, and adds the one picked", () => {
      const onAdd = vi.fn();

      renderWithI18n(<LanguageAdd codes={["en", "fr"]} onAdd={onAdd} />);
      fireEvent.keyDown(screen.getByRole("button", { name: "Dodaj język" }), {
        key: "Enter",
      });

      const items = screen.getAllByRole("menuitem");

      expect(items.map((item) => item.textContent)).toEqual([
        "angielski",
        "frfrancuski",
      ]);
      expect(items[0].querySelector("img")).toBeTruthy();

      fireEvent.click(items[1]);

      expect(onAdd).toHaveBeenCalledWith("fr");
    });
  });
});
