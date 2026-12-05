import { describe, expect, it } from "vitest";

import { countIssuesByTab } from "./countIssuesByTab";

describe("countIssuesByTab()", () => {
  describe("given issues on several tabs", () => {
    it("counts each tab", () => {
      expect(
        countIssuesByTab([
          { code: "quiz.title", tab: "basics", blocking: true },
          { code: "question.text", tab: "questions", blocking: true },
          { code: "limit.answers", tab: "questions", blocking: false },
        ]),
      ).toEqual({ basics: 1, questions: 2, results: 0 });
    });
  });
});
