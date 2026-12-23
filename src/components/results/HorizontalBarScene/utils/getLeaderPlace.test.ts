import { describe, expect, it } from "vitest";

import { getLeaderPlace } from "./getLeaderPlace";

describe("getLeaderPlace", () => {
  it("is the place of the highest value, the first of equals", () => {
    expect(getLeaderPlace([40, 70, 70])).toBe(1);
  });
});
