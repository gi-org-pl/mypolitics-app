import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { LanguageRow } from "./LanguageRow";

const renderRow = (code: string, isDefault: boolean, onRemove = vi.fn()) =>
  renderWithI18n(
    <ul>
      <LanguageRow code={code} isDefault={isDefault} onRemove={onRemove} />
    </ul>,
  );

describe("<LanguageRow />", () => {
  describe("given the default language", () => {
    it("shows its flag, its name and 'główny', and no remove button", () => {
      renderRow("pl", true);

      const row = screen.getByRole("listitem");

      expect(row.textContent).toBe("polskigłówny");
      expect(row.querySelector("img")).toBeTruthy();
      expect(screen.queryByRole("button")).toBeNull();
    });
  });

  describe("given another language", () => {
    it("removes it when its button is pressed", () => {
      const onRemove = vi.fn();

      renderRow("de", false, onRemove);
      fireEvent.click(screen.getByRole("button", { name: "Usuń: niemiecki" }));

      expect(screen.getByRole("listitem").textContent).toBe("niemiecki");
      expect(onRemove).toHaveBeenCalledTimes(1);
    });
  });
});
