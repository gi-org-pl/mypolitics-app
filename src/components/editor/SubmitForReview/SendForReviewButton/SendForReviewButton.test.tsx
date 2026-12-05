import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SendForReviewButton } from "./SendForReviewButton";

describe("<SendForReviewButton />", () => {
  describe("given nothing blocks sending", () => {
    it("sends when pressed and gives no reason", () => {
      const onSend = vi.fn();
      renderWithI18n(<SendForReviewButton blockingCount={0} onSend={onSend} />);

      const button = screen.getByRole("button", {
        name: "Wyślij do sprawdzenia",
      });
      fireEvent.click(button);

      expect(onSend).toHaveBeenCalledTimes(1);
      expect(button).not.toHaveAttribute("aria-describedby");
    });
  });

  describe.each([
    [1, "Uzupełnij 1 rzecz, aby wysłać"],
    [3, "Uzupełnij 3 rzeczy, aby wysłać"],
    [5, "Uzupełnij 5 rzeczy, aby wysłać"],
  ])("given %i things that block sending", (count, reason) => {
    it("is disabled and says why", () => {
      renderWithI18n(
        <SendForReviewButton blockingCount={count} onSend={vi.fn()} />,
      );

      const button = screen.getByRole("button", {
        name: "Wyślij do sprawdzenia",
      });
      expect(button).toBeDisabled();
      expect(button).toHaveAccessibleDescription(reason);
    });
  });
});
