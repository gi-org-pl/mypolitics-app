import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PasswordSignInForm } from "./PasswordSignInForm";
import type { PasswordSignInFormProps } from "./PasswordSignInForm.types";

const renderForm = (props: Partial<PasswordSignInFormProps> = {}) => {
  const onSubmit = vi.fn();
  renderWithI18n(
    <MemoryRouter>
      <PasswordSignInForm
        isSubmitting={false}
        passwordResetHref="/password-reset"
        onSubmit={onSubmit}
        {...props}
      />
    </MemoryRouter>,
  );

  return onSubmit;
};

const signInButton = () => screen.getByRole("button", { name: "Zaloguj się" });

describe("PasswordSignInForm", () => {
  describe("given the form", () => {
    it("has the two fields and the way to a new password", () => {
      renderForm();

      expect(screen.getByLabelText("E-mail")).toHaveAttribute("type", "email");
      expect(screen.getByLabelText("Hasło")).toHaveAttribute(
        "type",
        "password",
      );
      expect(
        screen.getByRole("link", { name: "Nie pamiętasz hasła?" }),
      ).toHaveAttribute("href", "/password-reset");
    });
  });

  describe("when it is sent with an address that is not one", () => {
    it("says so under the field, focuses it and sends nothing", () => {
      const onSubmit = renderForm();

      fireEvent.change(screen.getByLabelText("E-mail"), {
        target: { value: "ala.nowak@example" },
      });
      fireEvent.change(screen.getByLabelText("Hasło"), {
        target: { value: "sekret" },
      });
      fireEvent.click(signInButton());

      expect(screen.getByLabelText("E-mail")).toHaveAccessibleDescription(
        "To nie wygląda na adres e-mail.",
      );
      expect(screen.getByLabelText("E-mail")).toHaveFocus();
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("when it is sent without a password", () => {
    it("asks for it and focuses the field", () => {
      renderForm();

      fireEvent.change(screen.getByLabelText("E-mail"), {
        target: { value: "ala.nowak@example.com" },
      });
      fireEvent.click(signInButton());

      expect(screen.getByLabelText("Hasło")).toHaveAccessibleDescription(
        "Wpisz hasło.",
      );
      expect(screen.getByLabelText("Hasło")).toHaveFocus();
    });
  });

  describe("when it is sent filled in", () => {
    it("hands the address and the password out", () => {
      const onSubmit = renderForm();

      fireEvent.change(screen.getByLabelText("E-mail"), {
        target: { value: "ala.nowak@example.com" },
      });
      fireEvent.change(screen.getByLabelText("Hasło"), {
        target: { value: "sekret" },
      });
      fireEvent.click(signInButton());

      expect(onSubmit).toHaveBeenCalledWith({
        email: "ala.nowak@example.com",
        password: "sekret",
      });
    });
  });

  describe("given a sign-in on its way", () => {
    it("locks the fields", () => {
      renderForm({ isSubmitting: true });

      expect(screen.getByLabelText("E-mail")).toBeDisabled();
      expect(screen.getByLabelText("Hasło")).toBeDisabled();
    });
  });

  describe("given Google is waited for", () => {
    it("disables the button", () => {
      renderForm({ isDisabled: true });

      expect(signInButton()).toBeDisabled();
    });
  });
});
