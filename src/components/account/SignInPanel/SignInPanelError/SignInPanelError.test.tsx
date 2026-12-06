import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SignInPanelError } from "./SignInPanelError";

describe("SignInPanelError", () => {
  describe("given an error", () => {
    it("announces its title and what to do", () => {
      renderWithI18n(<SignInPanelError error={{ kind: "failed" }} />);

      const alert = screen.getByRole("alert");
      expect(alert).toHaveTextContent("Coś poszło nie tak");
      expect(alert).toHaveTextContent(
        "Nie udało się zalogować. Spróbuj jeszcze raz.",
      );
      expect(screen.queryByRole("button")).toBeNull();
    });
  });

  describe("given an address not confirmed yet", () => {
    const error = {
      kind: "email-not-verified",
      email: "ala.nowak@example.com",
    } as const;

    it("offers a new link", () => {
      const onResend = vi.fn();
      renderWithI18n(<SignInPanelError error={error} onResend={onResend} />);

      fireEvent.click(
        screen.getByRole("button", { name: "Wyślij link ponownie" }),
      );

      expect(onResend).toHaveBeenCalledOnce();
    });

    it("disables the offer while the link is on its way", () => {
      renderWithI18n(
        <SignInPanelError error={error} isResending onResend={vi.fn()} />,
      );

      expect(
        screen.getByRole("button", { name: "Wyślij link ponownie" }),
      ).toBeDisabled();
    });
  });
});
