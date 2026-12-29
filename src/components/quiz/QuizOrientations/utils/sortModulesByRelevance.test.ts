import { describe, expect, it } from "vitest";

import { sortModulesByRelevance } from "./sortModulesByRelevance";

describe("sortModulesByRelevance()", () => {
  it("puts the header first, then the lists, then the axes, each in the author's order", () => {
    const modules = [
      { type: "multi_axis" as const, axisIds: ["a"] },
      { type: "traits" as const, axisIds: [] },
      { type: "horizontal_bar" as const, axisIds: [] },
      { type: "header" as const, axisIds: [] },
      { type: "nolan_chart" as const, axisIds: ["b"] },
    ];

    expect(sortModulesByRelevance(modules).map(({ type }) => type)).toEqual([
      "header",
      "traits",
      "horizontal_bar",
      "multi_axis",
      "nolan_chart",
    ]);
    expect(modules[0].type).toBe("multi_axis");
  });
});
