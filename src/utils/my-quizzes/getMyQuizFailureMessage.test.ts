import { describe, expect, it } from "vitest";

import {
  MY_QUIZ_FAILURE_MESSAGES,
  MY_QUIZ_FAILURE_REASON_MESSAGES,
} from "@/constants/my-quizzes";

import { getMyQuizFailureMessage } from "./getMyQuizFailureMessage";

describe("getMyQuizFailureMessage()", () => {
  it("says the reason where there are words for it", () => {
    expect(getMyQuizFailureMessage({ kind: "delete", reason: "conflict" })).toBe(
      MY_QUIZ_FAILURE_REASON_MESSAGES.delete?.conflict,
    );
  });

  it("says that the task did not work otherwise", () => {
    expect(getMyQuizFailureMessage({ kind: "copy" })).toBe(
      MY_QUIZ_FAILURE_MESSAGES.copy,
    );
    expect(getMyQuizFailureMessage({ kind: "copy", reason: "conflict" })).toBe(
      MY_QUIZ_FAILURE_MESSAGES.copy,
    );
  });
});
