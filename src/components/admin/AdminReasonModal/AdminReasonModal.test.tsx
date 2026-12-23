import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { renderWithInlineClose } from "@/utils/vitest/renderWithInlineClose";

import { AdminReasonModal } from "./AdminReasonModal";
import type { AdminReasonModalProps } from "./AdminReasonModal.types";

const setup = (props: Partial<AdminReasonModalProps> = {}) => {
  const handlers = {
    onReasonChange: vi.fn(),
    onConfirm: vi.fn(),
    onCancel: vi.fn(),
  };

  renderWithI18n(
    <AdminReasonModal
      isOpen
      title="Przywrócić konto?"
      description="Konto znów będzie aktywne."
      label="Powód"
      reason="Wyjaśnione."
      confirmLabel="Przywróć"
      isSending={false}
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

const confirmButton = () =>
  screen.getByRole("button", { name: "Przywróć" }) as HTMLButtonElement;

describe("<AdminReasonModal />", () => {
  describe("given a reason", () => {
    it("shows the question, the words and the field, and confirms", () => {
      const { onConfirm } = setup();

      expect(screen.getByText("Przywrócić konto?")).toBeTruthy();
      expect(
        screen.getByRole("dialog").getAttribute("aria-describedby"),
      ).toBeTruthy();

      fireEvent.click(confirmButton());

      expect(onConfirm).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the reason is typed", () => {
    it("passes it on", () => {
      const { onReasonChange } = setup();

      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "Inny powód." },
      });

      expect(onReasonChange).toHaveBeenCalledWith("Inny powód.");
    });
  });

  describe("given a blank reason and no description", () => {
    it("holds the button and describes nothing", () => {
      setup({ reason: "  ", description: undefined });

      expect(confirmButton().disabled).toBe(true);
      expect(
        screen.getByRole("dialog").getAttribute("aria-describedby"),
      ).toBeNull();
    });
  });

  describe("given a failure of the last try", () => {
    it("announces it", () => {
      setup({ failure: "Nie udało się. Spróbuj ponownie." });

      expect(screen.getByRole("alert").textContent).toBe(
        "Nie udało się. Spróbuj ponownie.",
      );
    });
  });

  describe("when Anuluj is pressed", () => {
    it("cancels", () => {
      const { onCancel } = setup();

      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onCancel).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the parent renders again with a new close callback", () => {
    it("leaves the focus where it was", () => {
      const { rerender } = renderWithInlineClose((close) => (
        <AdminReasonModal
          isOpen
          title="Przywrócić konto?"
          label="Powód"
          reason=""
          onReasonChange={vi.fn()}
          confirmLabel="Przywróć"
          isSending={false}
          onConfirm={vi.fn()}
          onCancel={close}
        />
      ));
      const control = screen.getByRole("textbox", { name: "Powód" });

      control.focus();
      rerender();

      expect(control).toHaveFocus();
    });
  });
});
