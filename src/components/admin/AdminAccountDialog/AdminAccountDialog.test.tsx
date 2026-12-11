import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountDialog } from "./AdminAccountDialog";
import type { AdminAccountDialogProps } from "./AdminAccountDialog.types";

const setup = (props: Partial<AdminAccountDialogProps> = {}) => {
  const handlers = { onConfirm: vi.fn(), onCancel: vi.fn() };

  renderWithI18n(
    <AdminAccountDialog
      step="suspend"
      isSending={false}
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

const field = () => screen.getByRole("textbox", { name: "Powód" });

describe("<AdminAccountDialog />", () => {
  describe("given the suspend step", () => {
    it("says what follows and holds the slide until the reason is typed, then suspends with it", () => {
      const { onConfirm } = setup();
      const slider = () =>
        screen.getByRole("slider", { name: "Przesuń, aby zawiesić" });

      expect(screen.getByText("Zawiesić konto?")).toBeTruthy();
      expect(
        screen.getByText(
          "Wylogujemy tę osobę ze wszystkich urządzeń. Powód wyślemy jej e-mailem.",
        ),
      ).toBeTruthy();
      expect(slider().getAttribute("aria-disabled")).toBe("true");

      fireEvent.change(field(), { target: { value: "Spam w tytułach." } });
      fireEvent.keyDown(slider(), { key: "End" });

      expect(onConfirm).toHaveBeenCalledWith("Spam w tytułach.");
    });
  });

  describe("given the two-step reset", () => {
    it("says what follows and confirms on its own slide", () => {
      const { onConfirm } = setup({ step: "mfa-reset" });

      expect(screen.getByText("Wyłączyć logowanie dwuetapowe?")).toBeTruthy();
      expect(
        screen.getByText(
          "Wylogujemy tę osobę ze wszystkich urządzeń i wyślemy jej link do ustawienia hasła.",
        ),
      ).toBeTruthy();

      fireEvent.change(field(), { target: { value: "Zgubiony telefon." } });
      fireEvent.keyDown(
        screen.getByRole("slider", { name: "Przesuń, aby wyłączyć" }),
        { key: "End" },
      );

      expect(onConfirm).toHaveBeenCalledWith("Zgubiony telefon.");
    });
  });

  describe("given the reinstate step", () => {
    it("asks for the reason and reinstates with the button", () => {
      const { onConfirm } = setup({ step: "reinstate" });
      const button = screen.getByRole("button", {
        name: "Przywróć",
      }) as HTMLButtonElement;

      expect(screen.getByText("Przywrócić konto?")).toBeTruthy();
      expect(button.disabled).toBe(true);

      fireEvent.change(field(), { target: { value: "Wyjaśnione." } });
      fireEvent.click(button);

      expect(onConfirm).toHaveBeenCalledWith("Wyjaśnione.");
    });
  });

  describe("while the step is sent", () => {
    it("holds the slide and the field", () => {
      setup({ isSending: true });

      expect(screen.getByRole("slider").getAttribute("aria-disabled")).toBe(
        "true",
      );
      expect((field() as HTMLTextAreaElement).disabled).toBe(true);
    });
  });

  describe.each(["suspend", "reinstate"] as const)(
    "given the last admin refused in the %s dialog",
    (step) => {
      it("says why in the panel's words", () => {
        setup({
          step,
          failure: {
            kind: "conflict",
            message: "At least one admin account must remain.",
          },
        });

        expect(screen.getByRole("alert").textContent).toBe(
          "Musi zostać co najmniej jeden aktywny administrator.",
        );
      });
    },
  );

  describe("when Anuluj is pressed", () => {
    it("cancels", () => {
      const { onCancel } = setup({ step: "mfa-reset" });

      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onCancel).toHaveBeenCalledTimes(1);
    });
  });
});
