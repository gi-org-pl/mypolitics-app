import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";
import { renderWithInlineClose } from "@/utils/vitest/renderWithInlineClose";

import { SignOutEverywhereModal } from "./SignOutEverywhereModal";

const renderModal = (
  props: Partial<Parameters<typeof SignOutEverywhereModal>[0]> = {},
) => {
  const handlers = { onConfirm: vi.fn(), onCancel: vi.fn() };

  renderWithSession(
    <SignOutEverywhereModal isOpen isBusy={false} {...handlers} {...props} />,
  );

  return handlers;
};

describe("<SignOutEverywhereModal />", () => {
  describe("given it is open", () => {
    it("asks, says this device signs out too, and confirms or cancels", () => {
      const { onConfirm, onCancel } = renderModal();

      expect(screen.getByRole("dialog")).toHaveTextContent(
        "Wylogować ze wszystkich urządzeń?",
      );
      expect(
        screen.getByText("Także z tego. Potem zaloguj się jeszcze raz."),
      ).toBeVisible();

      fireEvent.click(screen.getByRole("button", { name: "Wyloguj wszędzie" }));
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onConfirm).toHaveBeenCalledOnce();
      expect(onCancel).toHaveBeenCalled();
    });
  });

  describe("given a request on the way", () => {
    it("takes no other press", () => {
      renderModal({ isBusy: true });

      expect(screen.getByRole("button", { name: "Anuluj" })).toBeDisabled();
      expect(
        screen.getByRole("button", { name: /Wyloguj wszędzie/ }),
      ).toBeDisabled();
    });
  });

  describe("given the last try failed", () => {
    it("says why", () => {
      renderModal({ error: "Nie udało się wylogować." });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się wylogować.",
      );
    });
  });

  describe("given it is closed", () => {
    it("shows nothing", () => {
      renderModal({ isOpen: false });

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  describe("when the parent renders again with a new close callback", () => {
    it("leaves the focus where it was", () => {
      const { rerender } = renderWithInlineClose((close) => (
        <SignOutEverywhereModal
          isOpen
          isBusy={false}
          onConfirm={vi.fn()}
          onCancel={close}
        />
      ));
      const control = screen.getByRole("button", { name: "Wyloguj wszędzie" });

      control.focus();
      rerender();

      expect(control).toHaveFocus();
    });
  });
});
