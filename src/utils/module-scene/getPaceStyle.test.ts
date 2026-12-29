import { describe, expect, it } from "vitest";

import { getPaceStyle } from "./getPaceStyle";

describe("getPaceStyle", () => {
  it("sets the pace of the values inside an element", () => {
    expect(getPaceStyle(120)).toEqual({ "--motion-value-duration": "120ms" });
  });
});
