import { describe, expect, it } from "vitest";

import type { SurveySession } from "@/types/survey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { debugSurvey } from "./debugSurvey.fixtures";
import { fillSessionAnswers } from "./fillSessionAnswers";
import { getDebugResult } from "./getDebugResult";
import { toAnswerPicker } from "./toAnswerPicker";

const fillAs = (orientationId: string): SurveySession =>
  fillSessionAnswers(
    debugSurvey,
    createStartedSession(debugSurvey),
    toAnswerPicker(orientationId),
    "all",
  );

describe("getDebugResult()", () => {
  describe("given every question answered as the left would", () => {
    const result = getDebugResult(debugSurvey, fillAs("left"));

    it("names the left the leader, as the result screen would", () => {
      expect(result.resolved.leader?.orientation.id).toBe("left");
      expect(result.resolved.leader?.value).toBe(100);
    });

    it("ranks every orientation by its share of the points", () => {
      expect(
        result.ranking.map(({ orientation, points, maximum }) => [
          orientation.id,
          points,
          maximum,
        ]),
      ).toEqual([
        ["left", 5, 5],
        ["right", 1, 5],
        ["centre", 0, 1],
      ]);
    });

    it("gives the axis both of its sides", () => {
      expect(result.axes).toHaveLength(1);
      expect(result.axes[0]).toMatchObject({
        kind: "two-sided",
        leadingSide: "start",
      });
    });

    it("holds the hand-in the session would send", () => {
      expect(result.input.answers).toEqual([
        { questionId: "q1", answerId: "q1-a1" },
        { questionId: "q2", answerId: "q2-a1" },
        { questionId: "q3", answerId: "q3-a1" },
      ]);
    });
  });

  describe("given no answers", () => {
    it("has no leader and no values", () => {
      const result = getDebugResult(
        debugSurvey,
        createStartedSession(debugSurvey),
      );

      expect(result.resolved.leader).toBeUndefined();
      expect(result.ranking.every(({ value }) => value === undefined)).toBe(
        true,
      );
    });
  });

  describe("given skipped questions", () => {
    it("scores only the answered ones, as the hand-in carries no skip", () => {
      const result = getDebugResult(
        debugSurvey,
        createStartedSession(debugSurvey, 3),
      );

      expect(result.input.answers).toEqual([]);
      expect(result.ranking.every(({ maximum }) => maximum === 0)).toBe(true);
    });
  });
});
