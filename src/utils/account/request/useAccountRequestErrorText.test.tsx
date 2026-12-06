import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { useAccountRequestErrorText } from "./useAccountRequestErrorText";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const renderText = () =>
  renderHook(() => useAccountRequestErrorText("Nie wyszło."), { wrapper })
    .result.current;

describe("useAccountRequestErrorText()", () => {
  describe("given too many requests with the wait", () => {
    it("says how many minutes to wait", () => {
      expect(
        renderText()({ kind: "rate-limited", retryAfterSeconds: 90 }),
      ).toBe("Za dużo prób. Spróbuj ponownie za 2 min.");
    });
  });

  describe("given too many requests without the wait", () => {
    it("says to wait a few minutes", () => {
      expect(renderText()({ kind: "rate-limited" })).toBe(
        "Za dużo prób. Spróbuj ponownie za kilka minut.",
      );
    });
  });

  describe("given a failure", () => {
    it("is the caller's sentence", () => {
      expect(renderText()({ kind: "failed" })).toBe("Nie wyszło.");
    });
  });

  describe("given any other outcome", () => {
    it.each([
      undefined,
      { kind: "done" },
      { kind: "invalid" },
    ])("says nothing for %j", (outcome) => {
      expect(renderText()(outcome)).toBeUndefined();
    });
  });
});
