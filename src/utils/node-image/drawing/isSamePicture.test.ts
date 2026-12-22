import { describe, expect, it } from "vitest";

import { isSamePicture } from "./isSamePicture";

const createPicture = (...values: number[]) =>
  ({ data: new Uint8ClampedArray(values) }) as unknown as ImageData;

describe("isSamePicture()", () => {
  it("is true for the same pixels", () => {
    expect(isSamePicture(createPicture(1, 2), createPicture(1, 2))).toBe(true);
  });

  it("is false when one of them differs", () => {
    expect(isSamePicture(createPicture(1, 2), createPicture(1, 3))).toBe(false);
  });
});
