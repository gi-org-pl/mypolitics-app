import { describe, expect, it } from "vitest";

import { getOwnValue } from "./getOwnValue";

describe("getOwnValue", () => {
  it("is the value as the result has it, a zero included", () => {
    expect(getOwnValue({ value: 49.505 })).toBe(49.505);
    expect(getOwnValue({ value: 0 })).toBe(0);
  });

  it("fails where there is no value, and makes none up", () => {
    expect(() => getOwnValue({})).toThrow();
    expect(() => getOwnValue({ value: Number.NaN })).toThrow();
  });
});
