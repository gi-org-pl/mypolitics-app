import { describe, expect, it } from "vitest";

import type { AxisScale } from "@/types/axis";
import { createAxisPair } from "@/utils/vitest/createAxisPair";

import { toShortResultsAxis } from "./toShortResultsAxis";

describe("toShortResultsAxis()", () => {
  it("names the side with the higher value as the lead", () => {
    const axis = createAxisPair("axis", "Lewica", "Prawica", 30, 60);

    expect(
      toShortResultsAxis(axis, { marker: 50 }, "Gospodarka"),
    ).toMatchObject({
      id: "axis",
      name: "Gospodarka",
      lead: axis.end.orientation,
      marker: 50,
    });
  });

  it("keeps how the module reads its bars", () => {
    const axis = createAxisPair("axis", "Lewica", "Prawica", 30, 60);

    expect(
      toShortResultsAxis(axis, { marker: false, axisScale: "separate" }).scale,
    ).toBe("separate");
  });

  it("names the lead of what the bar shows", () => {
    const axis = createAxisPair("axis", "Lewica", "Prawica", 51, 50);
    const getLead = (axisScale?: AxisScale) =>
      toShortResultsAxis(axis, { marker: false, axisScale }).lead;

    expect(getLead()).toBeNull();
    expect(getLead("separate")).toBe(axis.start.orientation);
  });

  it("names no lead of equal sides", () => {
    const axis = createAxisPair("axis", "Lewica", "Prawica", 50, 50);

    expect(toShortResultsAxis(axis, { marker: false }).lead).toBeNull();
  });
});
