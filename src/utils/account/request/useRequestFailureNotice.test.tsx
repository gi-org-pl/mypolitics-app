import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { useRequestFailureNotice } from "./useRequestFailureNotice";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

describe("useRequestFailureNotice", () => {
  describe("given no failure", () => {
    it("has no notice", () => {
      const { result } = renderHook(
        () => useRequestFailureNotice(undefined, "Nie wyszło."),
        { wrapper },
      );

      expect(result.current).toBeUndefined();
    });
  });

  describe("given a failed request", () => {
    it("says the given sentence", () => {
      const { result } = renderHook(
        () => useRequestFailureNotice({ kind: "failed" }, "Nie wyszło."),
        { wrapper },
      );

      expect(result.current).toEqual({
        title: "Coś poszło nie tak",
        text: "Nie wyszło.",
      });
    });
  });

  describe("given too many tries", () => {
    it("says when to try again", () => {
      const { result } = renderHook(
        () =>
          useRequestFailureNotice(
            { kind: "rate-limited", retryAfterSeconds: 120 },
            "Nie wyszło.",
          ),
        { wrapper },
      );

      expect(result.current).toEqual({
        title: "Za dużo prób",
        text: "Spróbuj ponownie za 2 min.",
      });
    });

    it("says a few minutes without a time", () => {
      const { result } = renderHook(
        () => useRequestFailureNotice({ kind: "rate-limited" }, "Nie wyszło."),
        { wrapper },
      );

      expect(result.current?.text).toBe("Spróbuj ponownie za kilka minut.");
    });
  });
});
