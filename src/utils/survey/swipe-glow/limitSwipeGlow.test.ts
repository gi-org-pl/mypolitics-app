import { expect, it } from "vitest";

import { limitSwipeGlow } from "./limitSwipeGlow";

it("limitSwipeGlow() leaves the light parts and holds back the dense ones", () => {
  const data = new Uint8ClampedArray([9, 8, 7, 20, 9, 8, 7, 255]);

  limitSwipeGlow({ data }, 0.5);

  expect([...data.slice(0, 4)]).toEqual([9, 8, 7, 20]);
  expect(data[7]).toBeLessThan(128);
  expect(data[7]).toBeGreaterThan(100);
});
