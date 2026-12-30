import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { RESULT_OVERDUE_MS } from "@/constants/survey";

import { isResultOverdue } from "./isResultOverdue";

const STORED_AT = "2026-12-30T10:00:00.000Z";

const isOverdueAfter = (ageMs: number) => {
  vi.setSystemTime(Date.parse(STORED_AT) + ageMs);

  return isResultOverdue({ createdAt: STORED_AT });
};

describe("isResultOverdue()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("given a result that says when it was stored", () => {
    it("is overdue once a whole wait has passed since", () => {
      expect(isOverdueAfter(0)).toBe(false);
      expect(isOverdueAfter(RESULT_OVERDUE_MS - 1)).toBe(false);
      expect(isOverdueAfter(RESULT_OVERDUE_MS)).toBe(true);
    });

    it("is not overdue when the clock of the device is behind", () => {
      expect(isOverdueAfter(-60_000)).toBe(false);
    });
  });

  describe("given a result that does not say it, or not as a date", () => {
    it.each([[undefined], ["yesterday"]])("is not overdue: %s", (createdAt) => {
      expect(isResultOverdue({ createdAt })).toBe(false);
    });
  });
});
