import { describe, expect, it } from "vitest";

import { toImportProblem } from "./toImportProblem";

describe("toImportProblem()", () => {
  describe.each([
    ["newer-version", "newer-version"],
    ["storage", "storage"],
    ["not-json", "not-a-quiz"],
    ["not-a-draft", "not-a-quiz"],
  ] as const)("given the error '%s'", (error, problem) => {
    it(`counts it as '${problem}'`, () => {
      expect(toImportProblem(error)).toBe(problem);
    });
  });
});
