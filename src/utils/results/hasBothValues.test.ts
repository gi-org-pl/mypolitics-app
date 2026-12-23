import { describe, expect, it } from "vitest";

import { hasBothValues } from "./hasBothValues";

describe("hasBothValues", () => {
  it.each([
    [{ start: { value: 0 }, end: { value: 60 } }, true],
    [{ start: { value: 40 }, end: {} }, false],
    [{ start: {}, end: { value: 60 } }, false],
    [{ start: {}, end: {} }, false],
  ])("needs a percent on each side: %j", (axis, expected) => {
    expect(hasBothValues(axis)).toBe(expected);
  });
});
