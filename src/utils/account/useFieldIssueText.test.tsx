import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { useFieldIssueText } from "./useFieldIssueText";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

describe("useFieldIssueText", () => {
  describe("given an issue", () => {
    it("says what is wrong, with the API's limits", () => {
      const { result } = renderHook(() => useFieldIssueText(), { wrapper });

      expect(result.current("email-malformed")).toBe(
        "To nie wygląda na adres e-mail.",
      );
      expect(result.current("password-too-short")).toBe(
        "Hasło musi mieć co najmniej 12 znaków.",
      );
      expect(result.current("password-too-long")).toBe(
        "Hasło może mieć najwyżej 128 znaków.",
      );
    });
  });

  describe("given no issue", () => {
    it("says nothing", () => {
      const { result } = renderHook(() => useFieldIssueText(), { wrapper });

      expect(result.current(undefined)).toBeUndefined();
    });
  });
});
