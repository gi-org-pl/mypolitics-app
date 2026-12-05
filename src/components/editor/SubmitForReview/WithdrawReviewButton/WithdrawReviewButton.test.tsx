import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { WithdrawReviewButton } from "./WithdrawReviewButton";

describe("<WithdrawReviewButton />", () => {
  describe("when pressed", () => {
    it("asks to withdraw", () => {
      const onWithdraw = vi.fn();
      renderWithI18n(<WithdrawReviewButton onWithdraw={onWithdraw} />);

      fireEvent.click(
        screen.getByRole("button", { name: "Wycofaj, aby edytować" }),
      );

      expect(onWithdraw).toHaveBeenCalledTimes(1);
    });
  });
});
