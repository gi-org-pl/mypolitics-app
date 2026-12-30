import { describe, expect, it } from "vitest";

import { toScoreTotal } from "@/services/api/utils/result/toScoreTotal";
import type { HolidayAnswers } from "@/types/how-it-works";
import { getScoreValue } from "@/utils/running-state/scores/getScoreValue";
import { calculateResult } from "@/utils/survey/result/calculateResult";
import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { getHolidayResult } from "./getHolidayResult";

const { quiz, answers } = createHolidayExample();

const getPercents = (given: HolidayAnswers, prioritized?: string[]) =>
  Object.fromEntries(
    Object.entries(getHolidayResult(quiz, given, prioritized)).map(
      ([id, { value }]) => [id, Math.round(value)],
    ),
  );

describe("getHolidayResult()", () => {
  describe("given the sample answers", () => {
    it.each([[[]], [["place"]], [["pace"]]])(
      "has the numbers of the calculation of a real quiz, with the important topics %j",
      (prioritizedCategoryIds) => {
        const { orientations } = calculateResult(quiz, {
          prioritizedCategoryIds,
          answers: [
            { questionId: "trail", answerId: "trail-strongly-agree" },
            { questionId: "plan", answerId: "plan-strongly-agree" },
            { questionId: "water", answerId: "water-strongly-disagree" },
            { questionId: "sleep", answerId: "sleep-agree" },
            { questionId: "summit", answerId: "summit-disagree" },
          ],
        });
        const result = getHolidayResult(quiz, answers, prioritizedCategoryIds);

        expect(orientations).toHaveLength(8);
        for (const scored of orientations) {
          const total = toScoreTotal(scored);

          expect(result[scored.id]).toMatchObject({
            ...total,
            value: getScoreValue(total),
          });
        }
      },
    );

    it("gives the points and percents the page shows", () => {
      expect(getHolidayResult(quiz, answers)).toMatchObject({
        mountains: { points: 4, maximum: 6 },
        sea: { points: 1, maximum: 6 },
        calm: { points: 1, maximum: 4 },
        adventure: { points: 2, maximum: 4 },
      });
      expect(getPercents(answers)).toEqual({
        mountains: 67,
        sea: 17,
        calm: 25,
        adventure: 50,
        climber: 60,
        shepherd: 50,
        sailor: 30,
        sunbather: 20,
      });
    });
  });

  describe("given an important topic", () => {
    it("raises the percents of some and lowers those of others", () => {
      expect(getPercents(answers, ["place"])).toMatchObject({
        climber: 62,
        shepherd: 54,
        sailor: 27,
        sunbather: 19,
      });
      expect(getPercents(answers, ["pace"])).toMatchObject({
        climber: 58,
        shepherd: 46,
        sailor: 33,
        sunbather: 21,
      });
    });
  });

  describe("given a skipped question", () => {
    it("gives nobody a point, and lowers the percent all the same", () => {
      const skipped = getHolidayResult(quiz, { ...answers, trail: null });

      expect(skipped.mountains).toMatchObject({ points: 2, maximum: 6 });
      expect(skipped.sea).toMatchObject({ points: 1, maximum: 6 });
    });
  });

  describe("given no answers", () => {
    it("is 0% for everyone", () => {
      expect(new Set(Object.values(getPercents({})))).toEqual(new Set([0]));
    });
  });
});
