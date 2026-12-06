import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { WithdrawReviewModal } from "./WithdrawReviewModal";

describe("<WithdrawReviewModal />", () => {
  describe("given it is open", () => {
    it("says the quiz goes back to a draft, and withdraws on confirm", () => {
      const onConfirm = vi.fn();
      const onCancel = vi.fn();
      renderWithI18n(
        <WithdrawReviewModal
          isOpen
          isWithdrawing={false}
          onConfirm={onConfirm}
          onCancel={onCancel}
        />,
      );

      expect(screen.getByText(/Quiz wróci do szkicu/)).toBeVisible();
      fireEvent.click(screen.getByRole("button", { name: "Wycofaj" }));
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onConfirm).toHaveBeenCalledTimes(1);
      expect(onCancel).toHaveBeenCalledTimes(1);
    });
  });

  describe("given the withdrawal is on its way", () => {
    it("cannot be pressed twice", () => {
      renderWithI18n(
        <WithdrawReviewModal
          isOpen
          isWithdrawing
          onConfirm={vi.fn()}
          onCancel={vi.fn()}
        />,
      );

      expect(screen.getByRole("button", { name: /Wycofaj$/ })).toBeDisabled();
    });
  });
});
