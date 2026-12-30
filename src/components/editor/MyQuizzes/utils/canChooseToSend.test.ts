import { describe, expect, it } from "vitest";

import type { MyQuizStatus } from "@/types/my-quizzes";

import { canChooseToSend } from "./canChooseToSend";

describe("canChooseToSend()", () => {
  it.each<[MyQuizStatus, boolean]>([
    ["draft", true],
    ["returned", true],
    ["in-review", false],
    ["published", false],
    ["rejected", false],
  ])("given a quiz that is %s says %s", (status, expected) => {
    expect(canChooseToSend({ status }, undefined)).toBe(expected);
  });

  it.each([
    ["has nothing in the way", 0, false, true],
    ["has things to complete", 2, false, false],
    ["waits for a choice of the editor", 0, true, false],
  ])("given a draft that %s", (_, blockingCount, needsChoice, expected) => {
    expect(
      canChooseToSend({ status: "draft" }, { blockingCount, needsChoice }),
    ).toBe(expected);
  });
});
