import { describe, expect, it } from "vitest";

import { toStatusChangeOutcome } from "./toStatusChangeOutcome";

describe("toStatusChangeOutcome()", () => {
  it("is done when the API took the change", () => {
    expect(
      toStatusChangeOutcome({
        ok: true,
        status: "READY_FOR_REVIEW",
        reviewNote: null,
      }),
    ).toEqual({ outcome: true, isStale: false });
  });

  it.each([
    ["conflict", true, true],
    ["signed-out", "signed-out", true],
    ["forbidden", "forbidden", false],
    ["not-found", false, false],
    ["failed", false, false],
  ] as const)(
    "reads the refusal %s as %s, with a stale list: %s",
    (error, outcome, isStale) => {
      expect(toStatusChangeOutcome({ ok: false, error })).toEqual({
        outcome,
        isStale,
      });
    },
  );

  it("keeps the reason of an incomplete quiz", () => {
    expect(
      toStatusChangeOutcome({ ok: false, error: "not-ready", problems: [] }),
    ).toEqual({ outcome: "not-ready", isStale: false });
  });
});
