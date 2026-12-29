import { describe, expect, it } from "vitest";

import { getFlight } from "./getFlight";

const createBox = (left: number, top: number, size = 20) => ({
  left,
  top,
  width: size,
  height: size,
});

describe("getFlight", () => {
  it("goes from centre to centre inside the layer, over the straight line", () => {
    const flight = getFlight(
      createBox(110, 310),
      createBox(210, 110),
      createBox(100, 100, 400),
    );

    expect(flight.map(({ translate }) => translate)).toEqual([
      "20px 220px",
      "70px 84px",
      "120px 20px",
    ]);
    expect(flight.at(-1)).toMatchObject({ opacity: 0 });
  });
});
