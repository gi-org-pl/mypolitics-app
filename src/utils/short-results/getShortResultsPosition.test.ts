import { describe, expect, it } from "vitest";

import { findModule } from "@/utils/result-modules/resolvedModules.fixtures";

import { getShortResultsPosition } from "./getShortResultsPosition";

const compass = findModule("nolan_chart");
const emptyCompass = {
  ...compass,
  id: "empty",
  vertical: {
    ...compass.vertical,
    start: { ...compass.vertical.start, value: undefined },
  },
};

describe("getShortResultsPosition()", () => {
  it("gives the first compass that places the taker", () => {
    expect(
      getShortResultsPosition([findModule("traits"), emptyCompass, compass]),
    ).toBe(compass);
  });

  it("gives none when no compass places them", () => {
    expect(getShortResultsPosition([emptyCompass])).toBeUndefined();
  });
});
