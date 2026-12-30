import { describe, expect, it } from "vitest";

import { getSolveDay } from "./getSolveDay";

const TO = "2026-12-30T10:00:00.000Z";

describe("getSolveDay()", () => {
  it("ends on the day of the report and goes back day by day", () => {
    expect(getSolveDay(TO, 89, 90).toISOString()).toBe(TO);
    expect(getSolveDay(TO, 0, 90).toISOString()).toBe(
      "2026-10-02T10:00:00.000Z",
    );
  });
});
