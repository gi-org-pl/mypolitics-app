import { describe, expect, it } from "vitest";

import { getHandedOverAnswerKey } from "./getHandedOverAnswerKey";

describe("getHandedOverAnswerKey()", () => {
  it("names the record of a quiz by its project", () => {
    expect(getHandedOverAnswerKey("5ab50822")).toBe(
      "mypolitics:survey-handed-over-answer:5ab50822",
    );
  });

  it("gives two quizzes two keys", () => {
    expect(getHandedOverAnswerKey("first")).not.toBe(
      getHandedOverAnswerKey("second"),
    );
  });
});
