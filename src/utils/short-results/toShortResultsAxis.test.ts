import { describe, expect, it } from "vitest";

import { createAxisPair } from "@/utils/vitest/createAxisPair";

import { toShortResultsAxis } from "./toShortResultsAxis";

describe("toShortResultsAxis()", () => {
  it("names the side with the higher value as the lead", () => {
    const axis = createAxisPair("axis", "Lewica", "Prawica", 30, 60);

    expect(toShortResultsAxis(axis, 50, "Gospodarka")).toMatchObject({
      id: "axis",
      name: "Gospodarka",
      lead: axis.end.orientation,
      marker: 50,
    });
  });

  it("names no lead of equal sides", () => {
    const axis = createAxisPair("axis", "Lewica", "Prawica", 50, 50);

    expect(toShortResultsAxis(axis, false).lead).toBeNull();
  });
});
