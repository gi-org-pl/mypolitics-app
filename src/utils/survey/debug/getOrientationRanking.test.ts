import { describe, expect, it } from "vitest";

import { debugSurvey } from "./debugSurvey.fixtures";
import { getOrientationRanking } from "./getOrientationRanking";

describe("getOrientationRanking()", () => {
  it("puts the highest value first and an orientation with no value last", () => {
    const ranking = getOrientationRanking(debugSurvey, {
      left: { points: 1, maximum: 4, value: 25 },
      right: { points: 3, maximum: 4, value: 75 },
    });

    expect(ranking.map(({ orientation }) => orientation.id)).toEqual([
      "right",
      "left",
      "centre",
    ]);
    expect(ranking[2]).toMatchObject({ points: 0, maximum: 0 });
    expect(ranking[2].value).toBeUndefined();
  });

  it("keeps the quiz's order for equal values", () => {
    const ranking = getOrientationRanking(debugSurvey, {
      left: { points: 1, maximum: 2, value: 50 },
      right: { points: 1, maximum: 2, value: 50 },
      centre: { points: 1, maximum: 2, value: 50 },
    });

    expect(ranking.map(({ orientation }) => orientation.id)).toEqual([
      "left",
      "right",
      "centre",
    ]);
  });

  it("names an orientation in the form of the declared gender", () => {
    const ranking = getOrientationRanking(
      {
        orientations: [
          {
            id: "liberal",
            type: "identity",
            name: "Liberał",
            nameForms: { feminine: "Liberałka" },
          },
        ],
      },
      {},
      "female",
    );

    expect(ranking[0].orientation.name).toBe("Liberałka");
  });
});
