import { describe, expect, it } from "vitest";

import { getPointAt } from "./getPointAt";

const BOX = { left: 100, top: 50, width: 200, height: 200 };

describe("getPointAt", () => {
  it.each([
    ["the centre", 200, 150, { x: 0, y: 0 }],
    ["the top right corner", 300, 50, { x: 1, y: 1 }],
    ["the bottom left corner", 100, 250, { x: -1, y: -1 }],
  ])("reads %s of the map", (_, clientX, clientY, point) => {
    expect(getPointAt({ clientX, clientY }, BOX)).toEqual(point);
  });
});
