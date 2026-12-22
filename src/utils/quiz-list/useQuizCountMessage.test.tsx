import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useQuizCountMessage } from "./useQuizCountMessage";

describe("useQuizCountMessage()", () => {
  describe("given where the list is and how many quizzes match", () => {
    it.each([
      ["ready", 1, "Pasuje 1 quiz"],
      ["ready", 3, "Pasują 3 quizy"],
      ["ready", 0, "Pasuje 0 quizów"],
      ["loading", 0, "Wczytywanie quizów…"],
      ["failed", 0, undefined],
    ] as const)(
      "when it is %s with %i, announces %s",
      (status, count, message) => {
        const { result } = renderHook(
          () => useQuizCountMessage(status, count),
          {
            wrapper: ({ children }) => (
              <I18nProvider i18n={i18n}>{children}</I18nProvider>
            ),
          },
        );

        expect(result.current).toBe(message);
      },
    );
  });
});
