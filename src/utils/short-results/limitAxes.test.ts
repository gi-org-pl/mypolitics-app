import { describe, expect, it } from "vitest";

import type { ShortResultsAxis } from "@/types/short-results";
import { createAxisPair } from "@/utils/vitest/createAxisPair";

import { limitAxes } from "./limitAxes";

const createAxis = (
  id: string,
  start?: number,
  end?: number,
): ShortResultsAxis => ({
  ...createAxisPair(id, "Start", "End", start, end),
  lead: null,
  marker: false,
});

const axes = [
  createAxis("a", 50, 40),
  createAxis("b", 10, 90),
  createAxis("c", 40, 50),
  createAxis("d", undefined, 30),
];

const getIds = (max: number) => limitAxes(axes, max).map(({ id }) => id);

describe("limitAxes()", () => {
  it("keeps the axes with the widest lead, in their own order", () => {
    expect(getIds(2)).toEqual(["b", "d"]);
  });

  it("keeps the earlier of equal ones", () => {
    expect(getIds(3)).toEqual(["a", "b", "d"]);
  });

  it("keeps all when they fit", () => {
    expect(getIds(4)).toEqual(["a", "b", "c", "d"]);
  });

  it("takes a bar with no end for a lead over nothing", () => {
    const single: ShortResultsAxis = { ...createAxis("s", 70), end: undefined };

    expect(limitAxes([axes[0], single], 1)).toEqual([single]);
  });
});
