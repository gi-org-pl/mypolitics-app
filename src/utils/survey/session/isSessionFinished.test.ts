import { describe, expect, it } from "vitest";

import { SURVEY_PHASES } from "@/constants/survey";

import { isSessionFinished } from "./isSessionFinished";

describe("isSessionFinished()", () => {
  it("is true on the short results, and in no other phase", () => {
    expect(
      SURVEY_PHASES.filter((phase) => isSessionFinished({ phase })),
    ).toEqual(["short-results"]);
  });

  it("is false for a session whose phase is not known", () => {
    expect(isSessionFinished({})).toBe(false);
  });
});
