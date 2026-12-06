import { describe, expect, it } from "vitest";

import { parseAnswerEntries } from "./parseAnswerEntries";
import { toAnswersJson } from "./toAnswersJson";

const ENTRIES = [{ questionId: "q1", answerId: "q1-a1" }, { questionId: "q2" }];

describe("toAnswersJson()", () => {
  it("writes the survey and every entry", () => {
    expect(
      JSON.parse(toAnswersJson({ id: "survey" }, { entries: ENTRIES })),
    ).toEqual({ surveyId: "survey", answers: ENTRIES });
  });

  it("is read back by parseAnswerEntries", () => {
    expect(
      parseAnswerEntries(toAnswersJson({ id: "survey" }, { entries: ENTRIES })),
    ).toEqual(ENTRIES);
  });
});
