import { afterEach, describe, expect, it, vi } from "vitest";

import { stubPointer } from "./stubPointer";

describe("stubPointer()", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("matches the queries of the given pointer only", () => {
    stubPointer("fine");

    expect(matchMedia("(hover: hover) and (pointer: fine)").matches).toBe(true);
    expect(matchMedia("(pointer: coarse)").matches).toBe(false);
    expect(matchMedia("(max-width: 767px)").matches).toBe(false);
  });
});
