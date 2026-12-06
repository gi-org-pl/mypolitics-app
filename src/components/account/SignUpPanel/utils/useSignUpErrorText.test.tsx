import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { SignUpError } from "@/types/auth";

import { useSignUpErrorText } from "./useSignUpErrorText";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

describe("useSignUpErrorText", () => {
  describe.each<[SignUpError, string, string]>([
    [
      { kind: "captcha-failed" },
      "Nie udało się potwierdzić, że nie jesteś botem",
      "Zaznacz pole Cloudflare jeszcze raz.",
    ],
    [
      { kind: "captcha-unavailable" },
      "Rejestracja chwilowo nie działa",
      "Spróbuj za kilka minut albo załóż konto przez Google.",
    ],
    [
      { kind: "terms-outdated" },
      "Regulamin się zmienił",
      "Odśwież stronę, przeczytaj nową wersję i spróbuj jeszcze raz.",
    ],
    [
      { kind: "rate-limited", retryAfterSeconds: 3600 },
      "Za dużo prób",
      "Spróbuj ponownie za 60 min.",
    ],
    [
      { kind: "rate-limited" },
      "Za dużo prób",
      "Spróbuj ponownie za kilka minut.",
    ],
    [
      { kind: "failed" },
      "Coś poszło nie tak",
      "Nie udało się założyć konta. Spróbuj jeszcze raz.",
    ],
  ])("given %j", (error, title, text) => {
    it("gives its title and what to do", () => {
      const { result } = renderHook(() => useSignUpErrorText(error), {
        wrapper,
      });

      expect(result.current).toEqual([title, text]);
    });
  });
});
