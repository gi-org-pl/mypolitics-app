import { describe, expect, it } from "vitest";

import { checkInitialScriptBudget } from "./checkInitialScriptBudget";

const BUDGET = 170 * 1024;

describe("checkInitialScriptBudget()", () => {
  describe("given pages within the budget", () => {
    it("reports each and is not over", () => {
      expect(
        checkInitialScriptBudget(
          [{ htmlFile: "index.html", files: 12, gzipBytes: 150 * 1024 }],
          BUDGET,
        ),
      ).toEqual({
        report: "ok  index.html: 150.0 KB gzip in 12 files (budget 170.0 KB)",
        isOver: false,
      });
    });
  });

  describe("given a page over the budget", () => {
    it("marks it and is over", () => {
      const result = checkInitialScriptBudget(
        [
          { htmlFile: "index.html", files: 12, gzipBytes: 150 * 1024 },
          { htmlFile: "quiz/index.html", files: 15, gzipBytes: 200 * 1024 },
        ],
        BUDGET,
      );

      expect(result.isOver).toBe(true);
      expect(result.report.split("\n")[1]).toBe(
        "OVER  quiz/index.html: 200.0 KB gzip in 15 files (budget 170.0 KB)",
      );
    });
  });
});
