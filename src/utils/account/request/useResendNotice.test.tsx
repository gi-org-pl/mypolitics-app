import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { useResendNotice } from "./useResendNotice";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

describe("useResendNotice", () => {
  describe("given nothing sent again yet", () => {
    it("has no notice", () => {
      const { result } = renderHook(
        () => useResendNotice(undefined, undefined),
        {
          wrapper,
        },
      );

      expect(result.current).toBeUndefined();
    });
  });

  describe("given a link sent again", () => {
    it("says so in green", () => {
      const { result } = renderHook(() => useResendNotice("sent", undefined), {
        wrapper,
      });

      expect(result.current).toEqual({
        tone: "done",
        title: "Wysłaliśmy nowy link",
        text: "Poprzedni link został dezaktywowany",
      });
    });
  });

  describe("given too many tries", () => {
    it("says when to try again", () => {
      const { result } = renderHook(
        () => useResendNotice("rate-limited", 300),
        { wrapper },
      );

      expect(result.current).toEqual({
        title: "Za dużo prób",
        text: "Spróbuj ponownie za 5 min.",
      });
    });

    it("says a few minutes without a time", () => {
      const { result } = renderHook(
        () => useResendNotice("rate-limited", undefined),
        { wrapper },
      );

      expect(result.current?.text).toBe("Spróbuj ponownie za kilka minut.");
    });
  });

  describe("given a failed request", () => {
    it("asks to try again", () => {
      const { result } = renderHook(
        () => useResendNotice("failed", undefined),
        {
          wrapper,
        },
      );

      expect(result.current?.text).toBe(
        "Nie udało się wysłać linku. Spróbuj jeszcze raz.",
      );
    });
  });
});
