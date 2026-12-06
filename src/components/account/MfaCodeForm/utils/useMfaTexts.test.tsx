import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { useMfaTexts } from "./useMfaTexts";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

describe("useMfaTexts", () => {
  describe("given the app's code", () => {
    it("names the app's code and offers a recovery code", () => {
      const { result } = renderHook(
        () => useMfaTexts("app", undefined, undefined),
        { wrapper },
      );

      expect(result.current.heading).toBe("Kod z aplikacji");
      expect(result.current.otherMethod).toBe("Użyj kodu zapasowego");
      expect(result.current.fieldError).toBeUndefined();
    });
  });

  describe("given a recovery code", () => {
    it("names the recovery code and offers the app's", () => {
      const { result } = renderHook(
        () => useMfaTexts("recovery", undefined, undefined),
        { wrapper },
      );

      expect(result.current.heading).toBe("Kod zapasowy");
      expect(result.current.otherMethod).toBe("Użyj kodu z aplikacji");
    });
  });

  describe("given a wrong code", () => {
    it("says how many tries are left", () => {
      const { result } = renderHook(
        () =>
          useMfaTexts("app", undefined, {
            kind: "invalid-code",
            attemptsLeft: 4,
          }),
        { wrapper },
      );

      expect(result.current.fieldError).toBe(
        "Nieprawidłowy kod. Zostały 4 próby.",
      );
    });

    it("says only that it is wrong when no try is left", () => {
      const { result } = renderHook(
        () =>
          useMfaTexts("app", undefined, {
            kind: "invalid-code",
            attemptsLeft: 0,
          }),
        { wrapper },
      );

      expect(result.current.fieldError).toBe("Nieprawidłowy kod.");
    });
  });

  describe("given too many tries", () => {
    it("says when to try again", () => {
      const { result } = renderHook(
        () =>
          useMfaTexts("app", undefined, {
            kind: "rate-limited",
            retryAfterSeconds: 600,
          }),
        { wrapper },
      );

      expect(result.current.fieldError).toBe(
        "Za dużo prób. Spróbuj ponownie za 10 min.",
      );
    });

    it("says a few minutes when the API names no time", () => {
      const { result } = renderHook(
        () => useMfaTexts("app", undefined, { kind: "rate-limited" }),
        { wrapper },
      );

      expect(result.current.fieldError).toBe(
        "Za dużo prób. Spróbuj ponownie za kilka minut.",
      );
    });
  });

  describe("given a failed request", () => {
    it("asks to try again", () => {
      const { result } = renderHook(
        () => useMfaTexts("app", undefined, { kind: "failed" }),
        { wrapper },
      );

      expect(result.current.fieldError).toBe(
        "Nie udało się sprawdzić kodu. Spróbuj jeszcze raz.",
      );
    });
  });

  describe("given an issue of the press and an error of the API", () => {
    it("says the issue of the press", () => {
      const { result } = renderHook(
        () =>
          useMfaTexts("recovery", "recovery-code-missing", { kind: "failed" }),
        { wrapper },
      );

      expect(result.current.fieldError).toBe("Wpisz kod zapasowy.");
    });
  });
});
