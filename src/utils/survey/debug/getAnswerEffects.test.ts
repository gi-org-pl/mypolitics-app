import { describe, expect, it } from "vitest";

import { createScoredQuestion } from "@/utils/vitest/survey/createScoredQuestion";

import { debugSurvey } from "./debugSurvey.fixtures";
import { getAnswerEffects } from "./getAnswerEffects";

describe("getAnswerEffects()", () => {
  it("lists every answer with the orientations it feeds, in the answer's order", () => {
    const [, , question] = debugSurvey.questions;
    const effects = getAnswerEffects(debugSurvey, question);

    expect(effects.map(({ answer }) => answer.id)).toEqual(["q3-a1", "q3-a2"]);
    expect(
      effects.map(({ orientations }) => orientations.map(({ name }) => name)),
    ).toEqual([["Lewica", "Prawica"], ["Centrum"]]);
  });

  it("leaves out an orientation the quiz does not have", () => {
    const question = createScoredQuestion("q", [[1, ["left", "unknown"]]]);

    expect(
      getAnswerEffects(debugSurvey, question)[0].orientations.map(
        ({ id }) => id,
      ),
    ).toEqual(["left"]);
  });
});
