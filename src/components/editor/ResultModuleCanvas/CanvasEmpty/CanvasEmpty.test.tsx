import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CanvasEmpty } from "./CanvasEmpty";

describe("<CanvasEmpty />", () => {
  describe("given a result with only its header", () => {
    it("says so, gives an example and adds a module", () => {
      const onAdd = vi.fn();

      renderWithI18n(<CanvasEmpty hasHeader onAdd={onAdd} />);
      fireEvent.click(screen.getByRole("button", { name: "Dodaj moduł" }));

      expect(screen.getByText("Strona wyniku ma tylko nagłówek")).toBeTruthy();
      expect(
        screen.getByText("Dodaj moduły, np. ranking orientacji albo kompas."),
      ).toBeTruthy();
      expect(onAdd).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a result with nothing", () => {
    it("says it has no modules yet", () => {
      renderWithI18n(<CanvasEmpty hasHeader={false} onAdd={vi.fn()} />);

      expect(
        screen.getByText("Strona wyniku nie ma jeszcze modułów"),
      ).toBeTruthy();
    });
  });
});
