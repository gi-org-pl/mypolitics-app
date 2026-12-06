import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { SignInError } from "@/types/auth";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SignInPanelError } from "./SignInPanelError";

describe("SignInPanelError", () => {
  describe.each<[SignInError, string, string]>([
    [
      { kind: "cancelled", provider: "google" },
      "Logowanie przerwane",
      "Logowanie przez Google zostało przerwane. Spróbuj jeszcze raz.",
    ],
    [
      { kind: "provider-failed", provider: "google" },
      "Google nie odpowiada",
      "Nie udało się zalogować przez Google. Spróbuj za chwilę.",
    ],
    [
      { kind: "address-unverified", provider: "google" },
      "Adres e-mail niepotwierdzony",
      "Google nie potwierdził adresu e-mail tego konta, więc nie możemy go użyć do logowania.",
    ],
    [
      { kind: "account-mismatch", provider: "google" },
      "Inne konto Google",
      "Ten adres e-mail jest już połączony z innym kontem Google. Zaloguj się tamtym kontem.",
    ],
    [
      { kind: "suspended" },
      "Konto zawieszone",
      "To konto jest zawieszone. Napisz do nas: biuro@mypolitics.pl.",
    ],
    [
      { kind: "mfa-enabled", provider: "google" },
      "Logowanie dwuetapowe",
      "To konto ma logowanie dwuetapowe, więc nie można się do niego zalogować przez Google.",
    ],
    [
      { kind: "failed" },
      "Coś poszło nie tak",
      "Nie udało się zalogować. Spróbuj jeszcze raz.",
    ],
  ])("given %j", (error, title, text) => {
    it("announces its title and what to do", () => {
      renderWithI18n(<SignInPanelError error={error} />);

      const alert = screen.getByRole("alert");

      expect(alert).toHaveTextContent(title);
      expect(alert).toHaveTextContent(text);
    });
  });
});
