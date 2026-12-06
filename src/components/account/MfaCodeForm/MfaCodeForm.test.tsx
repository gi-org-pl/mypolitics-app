import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MfaCodeForm } from "./MfaCodeForm";
import type { MfaCodeFormProps } from "./MfaCodeForm.types";

const renderForm = (props: Partial<MfaCodeFormProps> = {}) => {
  const handlers = {
    onSubmit: vi.fn(),
    onMethodChange: vi.fn(),
    onBack: vi.fn(),
  };
  renderWithI18n(
    <MfaCodeForm method="app" isSubmitting={false} {...handlers} {...props} />,
  );

  return handlers;
};

describe("MfaCodeForm", () => {
  describe("given the app's code", () => {
    it("asks for it and focuses the field", () => {
      renderForm();

      expect(
        screen.getByRole("heading", { name: "Kod z aplikacji" }),
      ).toBeInTheDocument();
      expect(screen.getByLabelText("Kod")).toHaveFocus();
      expect(screen.getByLabelText("Kod")).toHaveAttribute(
        "inputmode",
        "numeric",
      );
    });
  });

  describe("when a code is sent", () => {
    it("hands it out", () => {
      const { onSubmit } = renderForm();

      fireEvent.change(screen.getByLabelText("Kod"), {
        target: { value: "482913" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Zaloguj się" }));

      expect(onSubmit).toHaveBeenCalledWith({ code: "482913" });
    });

    it("says what is wrong with a code that is not six digits", () => {
      const { onSubmit } = renderForm();

      fireEvent.change(screen.getByLabelText("Kod"), {
        target: { value: "48" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Zaloguj się" }));

      expect(screen.getByLabelText("Kod")).toHaveAccessibleDescription(
        "Wpisz 6 cyfr z aplikacji.",
      );
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("given a wrong code", () => {
    it("says so under the field", () => {
      renderForm({ error: { kind: "invalid-code", attemptsLeft: 4 } });

      expect(screen.getByLabelText("Kod")).toHaveAccessibleDescription(
        "Nieprawidłowy kod. Zostały 4 próby.",
      );
    });

    it("gives the focus back to the field once the answer is in", () => {
      const handlers = {
        onSubmit: vi.fn(),
        onMethodChange: vi.fn(),
        onBack: vi.fn(),
      };
      const { rerender } = renderWithI18n(
        <MfaCodeForm method="app" isSubmitting {...handlers} />,
      );
      expect(screen.getByLabelText("Kod")).not.toHaveFocus();

      rerender(
        <I18nProvider i18n={i18n}>
          <MfaCodeForm
            method="app"
            isSubmitting={false}
            error={{ kind: "invalid-code", attemptsLeft: 4 }}
            {...handlers}
          />
        </I18nProvider>,
      );

      expect(screen.getByLabelText("Kod")).toHaveFocus();
    });
  });

  describe("given a recovery code", () => {
    it("asks for one of the saved codes", () => {
      renderForm({ method: "recovery" });

      expect(
        screen.getByRole("heading", { name: "Kod zapasowy" }),
      ).toBeInTheDocument();
      expect(screen.getByLabelText("Kod zapasowy")).toBeInTheDocument();
    });
  });

  describe("when the other kind of code is chosen", () => {
    it("tells the parent", () => {
      const { onMethodChange } = renderForm();

      fireEvent.click(
        screen.getByRole("button", { name: "Użyj kodu zapasowego" }),
      );

      expect(onMethodChange).toHaveBeenCalledOnce();
    });
  });

  describe("when the person goes back", () => {
    it("tells the parent", () => {
      const { onBack } = renderForm();

      fireEvent.click(
        screen.getByRole("button", { name: "Wróć do logowania" }),
      );

      expect(onBack).toHaveBeenCalledOnce();
    });
  });

  describe("given a code on its way", () => {
    it("locks the field and the other kind of code", () => {
      renderForm({ isSubmitting: true });

      expect(screen.getByLabelText("Kod")).toBeDisabled();
      expect(
        screen.getByRole("button", { name: "Użyj kodu zapasowego" }),
      ).toBeDisabled();
    });
  });
});
