import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { SignInError } from "@/types/auth";

import { useSignInErrorText } from "./useSignInErrorText";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

describe("useSignInErrorText", () => {
  describe.each<[SignInError, string, string]>([
    [
      { kind: "cancelled", provider: "google" },
      "Logowanie przerwane",
      "Logowanie przez Google zostało przerwane. Spróbuj jeszcze raz.",
    ],
    [
      { kind: "provider-failed", provider: "google" },
      "Nie udało się zalogować przez Google",
      "Spróbuj jeszcze raz albo zaloguj się e-mailem i hasłem.",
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
      "To konto jest zawieszone",
      "Kontakt: relations@gi.org.pl",
    ],
    [
      { kind: "mfa-enabled", provider: "google" },
      "Logowanie dwuetapowe",
      "To konto ma logowanie dwuetapowe, więc nie można się do niego zalogować przez Google.",
    ],
    [
      { kind: "invalid-credentials" },
      "Nieprawidłowy e-mail lub hasło",
      "Sprawdź oba pola i spróbuj jeszcze raz.",
    ],
    [
      { kind: "email-not-verified", email: "ala.nowak@example.com" },
      "Najpierw potwierdź adres e-mail",
      "Link wysłaliśmy w wiadomości.",
    ],
    [
      { kind: "rate-limited", retryAfterSeconds: 700 },
      "Za dużo prób",
      "Spróbuj ponownie za 12 min.",
    ],
    [
      { kind: "rate-limited" },
      "Za dużo prób",
      "Spróbuj ponownie za kilka minut.",
    ],
    [
      { kind: "mfa-expired" },
      "Logowanie wygasło",
      "Kod trzeba wpisać w ciągu 5 minut. Zaloguj się jeszcze raz.",
    ],
    [
      { kind: "failed" },
      "Coś poszło nie tak",
      "Nie udało się zalogować. Spróbuj jeszcze raz.",
    ],
  ])("given %j", (error, title, text) => {
    it("gives its title and what to do", () => {
      const { result } = renderHook(() => useSignInErrorText(error), {
        wrapper,
      });

      expect(result.current).toEqual([title, text]);
    });
  });
});
