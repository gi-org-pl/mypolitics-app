import { describe, expect, it } from "vitest";

import {
  AXIS_SOURCE,
  UNANSWERED_AXIS_SOURCE,
} from "@/utils/module-scene/axisSource.fixtures";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useUnansweredNote } from "./useUnansweredNote";

describe("useUnansweredNote()", () => {
  it.each([
    [
      "a result without answers",
      UNANSWERED_AXIS_SOURCE,
      "Ten wynik nie ma zapisanych odpowiedzi.",
    ],
    ["a result with answers", AXIS_SOURCE, ""],
    ["nobody's result", null, ""],
  ])("given %s", (_, source, note) => {
    expect(
      renderHookWithI18n(() => useUnansweredNote(source)).result.current,
    ).toBe(note);
  });
});
