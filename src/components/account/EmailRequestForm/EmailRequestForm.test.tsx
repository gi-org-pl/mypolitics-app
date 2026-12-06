import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EmailRequestForm } from "./EmailRequestForm";

describe("EmailRequestForm", () => {
  describe("when an address is sent", () => {
    it("hands it out", () => {
      const onSubmit = vi.fn();
      renderWithI18n(
        <MemoryRouter>
          <EmailRequestForm
            submitLabel="Wyślij link"
            isSubmitting={false}
            backHref="/sign-in"
            onSubmit={onSubmit}
          />
        </MemoryRouter>,
      );

      fireEvent.change(screen.getByLabelText("E-mail"), {
        target: { value: "ala@example.com" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Wyślij link" }));

      expect(onSubmit).toHaveBeenCalledWith("ala@example.com");
      expect(
        screen.getByRole("link", { name: "Wróć do logowania" }),
      ).toHaveAttribute("href", "/sign-in");
    });
  });

  describe("when it is sent empty", () => {
    it("asks for the address under the field", () => {
      renderWithI18n(
        <EmailRequestForm
          submitLabel="Wyślij nowy link"
          isSubmitting={false}
          onSubmit={vi.fn()}
        />,
      );

      fireEvent.click(screen.getByRole("button", { name: "Wyślij nowy link" }));

      expect(screen.getByLabelText("E-mail")).toHaveAccessibleDescription(
        "Wpisz adres e-mail.",
      );
      expect(screen.queryByRole("link")).toBeNull();
    });
  });
});
