import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useAxisLine } from "./useAxisLine";

const entry = { orientation: createOrientation("side", "Strona") };
const AXES = ["Transport", "Zieleń"].map((label) => ({
  id: label,
  label,
  start: entry,
  end: entry,
}));

const getLine = (answered: number) =>
  renderHookWithI18n(() => useAxisLine(AXES, answered)).result.current;

describe("useAxisLine", () => {
  describe("given no answer yet", () => {
    it("says the rule", () => {
      expect(getLine(0)).toBe("Każda oś ma swoje pytania.");
    });
  });

  describe("given answers", () => {
    it("names the axis of the last one", () => {
      expect(getLine(2)).toBe("Ta odpowiedź dotyczy tylko osi „Zieleń”.");
      expect(getLine(3)).toBe("Ta odpowiedź dotyczy tylko osi „Transport”.");
    });
  });
});
