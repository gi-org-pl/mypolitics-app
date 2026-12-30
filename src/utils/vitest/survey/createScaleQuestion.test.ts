import { describe, expect, it } from "vitest";

import { createScaleQuestion } from "./createScaleQuestion";

describe("createScaleQuestion()", () => {
  it("gives each side of the scale its orientations, and the partial answers half the points", () => {
    const { text, possibleAnswers } = createScaleQuestion("park", "Teza.", {
      forIds: ["green"],
      againstIds: ["grey"],
      weight: 2,
    });

    expect(text).toBe("Teza.");
    expect(
      possibleAnswers.map(({ id, weight, orientationIds }) => [
        id,
        weight,
        ...orientationIds,
      ]),
    ).toEqual([
      ["park-a1", 2, "green"],
      ["park-a2", 1, "green"],
      ["park-a3", 1, "grey"],
      ["park-a4", 2, "grey"],
    ]);
  });
});
