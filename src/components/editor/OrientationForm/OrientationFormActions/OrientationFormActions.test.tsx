import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationFormActions } from "./OrientationFormActions";

describe("<OrientationFormActions />", () => {
  describe("given a new orientation", () => {
    it("adds it, cancels, and offers no delete", () => {
      const onCancel = vi.fn();
      const onSubmit = vi.fn();

      renderWithI18n(
        <OrientationFormActions
          isNew
          onCancel={onCancel}
          onSubmit={onSubmit}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Dodaj orientację" }));
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onSubmit).toHaveBeenCalledTimes(1);
      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole("button", { name: "Usuń" })).toBeNull();
    });
  });

  describe("given an orientation being edited", () => {
    it("saves it and deletes it", () => {
      const onDelete = vi.fn();
      const onSubmit = vi.fn();

      renderWithI18n(
        <OrientationFormActions
          isNew={false}
          onDelete={onDelete}
          onCancel={vi.fn()}
          onSubmit={onSubmit}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));
      fireEvent.click(screen.getByRole("button", { name: "Usuń" }));

      expect(onSubmit).toHaveBeenCalledTimes(1);
      expect(onDelete).toHaveBeenCalledTimes(1);
    });
  });
});
