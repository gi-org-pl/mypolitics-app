import { describe, expect, it } from "vitest";

import { dailySolvesSchema } from "./dailySolves";

const TO = "2026-12-30T10:00:00.000Z";

describe("dailySolvesSchema", () => {
  it("reads the series, those without a project too", () => {
    expect(
      dailySolvesSchema.parse({
        to: TO,
        series: [
          { projectId: "p", type: "OFFICIAL", counts: [1, 2] },
          { projectId: null, type: "COMMUNITY", counts: [0, 3] },
        ],
      }),
    ).toEqual({
      to: TO,
      series: [
        { projectId: "p", type: "OFFICIAL", counts: [1, 2] },
        { projectId: undefined, type: "COMMUNITY", counts: [0, 3] },
      ],
    });
  });

  it("keeps the solves of a type it does not know", () => {
    const { series } = dailySolvesSchema.parse({
      to: TO,
      series: [{ projectId: "p", type: "SPONSORED", counts: [4] }],
    });

    expect(series).toEqual([{ projectId: "p", type: undefined, counts: [4] }]);
  });

  it.each([
    [
      "a day that is no number of solves",
      { to: TO, series: [{ projectId: "p", type: "OFFICIAL", counts: [-1] }] },
    ],
    ["an end that is no date", { to: "today", series: [] }],
  ])("refuses %s", (_, answer) => {
    expect(dailySolvesSchema.safeParse(answer).success).toBe(false);
  });
});
