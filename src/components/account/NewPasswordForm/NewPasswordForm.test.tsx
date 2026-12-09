import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { NewPasswordForm } from "./NewPasswordForm";

describe("NewPasswordForm", () => {
  describe("given the form", () => {
    it("asks the browser for a new password and has no hint", () => {
      renderWithI18n(
        <NewPasswordForm
          label="Nowe hasło"
          submitLabel="Zapisz hasło"
          isSubmitting={false}
          onSubmit={vi.fn()}
        />,
      );

      const field = screen.getByLabelText("Nowe hasło");
      expect(field).toHaveAttribute("autocomplete", "new-password");
      expect(field).not.toHaveAccessibleDescription();
    });
  });

  describe("when a short password is sent", () => {
    it("names the API's minimum under the field", () => {
      const onSubmit = vi.fn();
      renderWithI18n(
        <NewPasswordForm
          label="Nowe hasło"
          submitLabel="Zapisz hasło"
          isSubmitting={false}
          onSubmit={onSubmit}
        />,
      );

      fireEvent.change(screen.getByLabelText("Nowe hasło"), {
        target: { value: "krótkie" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Zapisz hasło" }));

      expect(screen.getByLabelText("Nowe hasło")).toHaveAccessibleDescription(
        "Hasło musi mieć co najmniej 12 znaków.",
      );
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("when a good password is sent", () => {
    it("hands it out", () => {
      const onSubmit = vi.fn();
      renderWithI18n(
        <NewPasswordForm
          label="Hasło"
          submitLabel="Potwierdź adres"
          isSubmitting={false}
          onSubmit={onSubmit}
        />,
      );

      fireEvent.change(screen.getByLabelText("Hasło"), {
        target: { value: "a-long-password" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Potwierdź adres" }));

      expect(onSubmit).toHaveBeenCalledWith("a-long-password");
    });
  });
});
