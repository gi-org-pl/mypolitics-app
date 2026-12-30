import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { renderWithInlineClose } from "@/utils/vitest/renderWithInlineClose";

import { SendForReviewModal } from "./SendForReviewModal";

describe("<SendForReviewModal />", () => {
  describe("given it is open", () => {
    it("lists what is checked and says the quiz can be withdrawn", () => {
      renderWithI18n(
        <SendForReviewModal
          isOpen
          isSending={false}
          onConfirm={vi.fn()}
          onCancel={vi.fn()}
        />,
      );

      expect(screen.getByText("Wysłać quiz do sprawdzenia?")).toBeVisible();
      expect(screen.getAllByRole("listitem")).toHaveLength(3);
      expect(screen.getByText(/wycofaj go - wróci do szkicu/)).toBeVisible();
      expect(screen.queryByText(/tylko w tej przeglądarce/)).toBeNull();
    });

    it("sends on confirm and closes on cancel", () => {
      const onConfirm = vi.fn();
      const onCancel = vi.fn();
      renderWithI18n(
        <SendForReviewModal
          isOpen
          isSending={false}
          onConfirm={onConfirm}
          onCancel={onCancel}
        />,
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onConfirm).toHaveBeenCalledTimes(1);
      expect(onCancel).toHaveBeenCalledTimes(1);
    });
  });

  describe.each([
    [2, "Wysłać 2 quizy do sprawdzenia?"],
    [5, "Wysłać 5 quizów do sprawdzenia?"],
  ])("given %i quizzes sent together", (count, title) => {
    it("asks about all of them", () => {
      renderWithI18n(
        <SendForReviewModal
          isOpen
          count={count}
          isSending={false}
          onConfirm={vi.fn()}
          onCancel={vi.fn()}
        />,
      );

      expect(screen.getByRole("dialog", { name: title })).toBeVisible();
    });
  });

  describe("given the send is on its way", () => {
    it("cannot be sent twice", () => {
      renderWithI18n(
        <SendForReviewModal
          isOpen
          isSending
          onConfirm={vi.fn()}
          onCancel={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("button", { name: /Wyślij do sprawdzenia/ }),
      ).toBeDisabled();
    });
  });

  describe("when the parent renders again with a new close callback", () => {
    it("leaves the focus where it was", () => {
      const { rerender } = renderWithInlineClose((close) => (
        <SendForReviewModal
          isOpen
          isSending={false}
          onConfirm={vi.fn()}
          onCancel={close}
        />
      ));
      const control = screen.getByRole("button", {
        name: "Wyślij do sprawdzenia",
      });

      control.focus();
      rerender();

      expect(control).toHaveFocus();
    });
  });
});
