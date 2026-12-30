import { describe, expect, it } from "vitest";

import { createSwipeFrame } from "./createSwipeFrame";

describe("createSwipeFrame()", () => {
  it("is a card at rest but for what the test asks", () => {
    expect(createSwipeFrame()).toMatchObject({ x: 0, scale: 1, fill: 0 });
    expect(createSwipeFrame({ x: 5 })).toMatchObject({ x: 5, scale: 1 });
  });
});
