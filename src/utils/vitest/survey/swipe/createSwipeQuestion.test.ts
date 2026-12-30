import { describe, expect, it } from "vitest";

import { createSwipeQuestion } from "./createSwipeQuestion";

describe("createSwipeQuestion()", () => {
  it("has an answer with each icon of the scale, from the firmest yes", () => {
    const { text, possibleAnswers } = createSwipeQuestion("q", {
      text: "Teza.",
    });

    expect(text).toBe("Teza.");
    expect(possibleAnswers.map(({ id, step }) => [id, step])).toEqual([
      ["q-a1", "strongly-agree"],
      ["q-a2", "agree"],
      ["q-a3", "disagree"],
      ["q-a4", "strongly-disagree"],
    ]);
  });
});
