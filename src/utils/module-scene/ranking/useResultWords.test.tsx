import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useResultWords } from "./useResultWords";

const RESULT = {
  orientation: createOrientation("lew", "Lew"),
  name: "Lew",
  value: 50.8,
  place: 2,
  isTied: false,
};

const getWords = (isTied: boolean, isOwn?: boolean) =>
  renderHookWithI18n(() => useResultWords({ ...RESULT, isTied }, isOwn)).result
    .current;

describe("useResultWords()", () => {
  it("says the place, also a shared one", () => {
    expect(getWords(false).placeText).toBe("2. miejsce: Lew");
    expect(getWords(true).placeText).toBe("2. miejsce ex aequo: Lew");
  });

  it("speaks to the person of their own answers only", () => {
    expect(getWords(false, true).shareText).toBe(
      "Twoje odpowiedzi dały 51% możliwych punktów.",
    );
    expect(getWords(false).shareText).toBe(
      "Odpowiedzi dały 51% możliwych punktów.",
    );
  });
});
