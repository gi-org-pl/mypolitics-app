import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { rankRacers } from "./rankRacers";

const LION = createOrientation("lew", "Lew");
const EAGLE = createOrientation("orzel", "Orzeł");

describe("rankRacers", () => {
  it("puts the new percents in order", () => {
    expect(
      rankRacers(
        [
          { orientation: LION, value: 70 },
          { orientation: EAGLE, value: 60 },
        ],
        [50, 65],
      ),
    ).toEqual([
      { orientation: EAGLE, value: 65 },
      { orientation: LION, value: 50 },
    ]);
  });
});
