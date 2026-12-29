import { describe, expect, it } from "vitest";

import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useMatchLine } from "./useMatchLine";

const getLine = (value: number, isAnswered = true) =>
  renderHookWithI18n(() => useMatchLine(value, isAnswered)).result.current;

describe("useMatchLine", () => {
  describe("given no answer yet", () => {
    it("says the rule", () => {
      expect(getLine(90, false)).toBe(
        "Im więcej wspólnych odpowiedzi, tym bliższe dopasowanie.",
      );
    });
  });

  describe("given answers", () => {
    it.each([
      [49, "Poniżej 50% to jeszcze nie dopasowanie."],
      [50, "Od 50% dopasowanie jest częściowe."],
      [79, "Od 50% dopasowanie jest częściowe."],
      [80, "Od 80% to już pełne dopasowanie."],
    ])("says what %s percent means", (value, line) => {
      expect(getLine(value)).toBe(line);
    });
  });
});
