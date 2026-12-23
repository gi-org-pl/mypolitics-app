import { describe, expect, it } from "vitest";

import { resolveResult } from "@/utils/result-modules/resolveResult";
import {
  moduleQuiz,
  moduleQuizResult,
} from "@/utils/result-modules/resolveResult.fixtures";

import { getShortResults } from "./getShortResults";

describe("getShortResults()", () => {
  describe("given a quiz with a record of every module type", () => {
    const resolved = resolveResult(moduleQuiz, moduleQuizResult);

    it("fills every slot from the modules, and nothing twice", () => {
      const { identity, position, axes, matches, traits } =
        getShortResults(resolved);

      expect(identity).toBeDefined();
      expect(position?.type).toBe("nolan_chart");
      expect(axes.map(({ id }) => id)).not.toContain(position?.horizontal.id);
      expect(new Set(axes.map(({ id }) => id)).size).toBe(axes.length);
      expect(matches.map(({ orientation }) => orientation.id)).toEqual([
        "party-green",
        "party-left",
      ]);
      expect(traits.length).toBeGreaterThan(0);
    });
  });

  describe("given a quiz with no module", () => {
    it("fills no slot", () => {
      expect(getShortResults({ modules: [] })).toEqual({
        identity: undefined,
        position: undefined,
        axes: [],
        matches: [],
        traits: [],
      });
    });
  });
});
