import { describe, expect, it } from "vitest";

import { createAxisPair } from "@/utils/vitest/createAxisPair";

import { getModulePosition } from "./getModulePosition";

const horizontal = createAxisPair("h", "Lewica", "Prawica", 20, 80);

describe("getModulePosition()", () => {
  it("places the taker by the values of the two axes", () => {
    const position = getModulePosition({
      horizontal,
      vertical: createAxisPair("v", "Wolność", "Władza", 90, 10),
    });

    expect(position?.poles).toEqual({ horizontal: "end", vertical: "start" });
    expect(position?.x).toBeGreaterThan(0);
    expect(position?.y).toBeLessThan(0);
  });

  it("places nobody when a side has no value", () => {
    expect(
      getModulePosition({
        horizontal,
        vertical: createAxisPair("v", "Wolność", "Władza"),
      }),
    ).toBeNull();
  });
});
