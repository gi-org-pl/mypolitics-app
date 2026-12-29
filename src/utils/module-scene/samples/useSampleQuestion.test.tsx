import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useSampleQuestion } from "./useSampleQuestion";

describe("useSampleQuestion", () => {
  it("asks the statement with the four answers of the questionnaire", () => {
    const { result } = renderHook(() => useSampleQuestion("Lubię rower."), {
      wrapper: ({ children }) => (
        <I18nProvider i18n={i18n}>{children}</I18nProvider>
      ),
    });

    expect(result.current).toMatchObject({
      text: "Lubię rower.",
      answerType: "agree-or-disagree",
    });
    expect(
      result.current.possibleAnswers.map(({ text, weight }) => [text, weight]),
    ).toEqual([
      ["Zdecydowanie za", 2],
      ["Częściowo za", 1],
      ["Częściowo przeciw", 0],
      ["Zdecydowanie przeciw", 0],
    ]);
  });
});
