import { describe, expect, it } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { getTopicWeights } from "./getTopicWeights";

const { quiz } = createHolidayExample();

describe("getTopicWeights()", () => {
  describe("given no important topic", () => {
    it("gives the points of the answer to its orientation", () => {
      expect(getTopicWeights(quiz, [])).toMatchObject([
        {
          name: "Miejsce",
          question: "Wolę szlak niż plażę.",
          answer: { text: "Zdecydowanie za" },
          orientation: { name: "Góry" },
          isImportant: false,
          points: 2,
          mostPoints: 3,
        },
        {
          name: "Tempo",
          question: "Lubię wyjazdy bez planu.",
          orientation: { name: "Przygoda" },
          isImportant: false,
          points: 2,
          mostPoints: 3,
        },
      ]);
    });
  });

  describe("given an important topic", () => {
    it("multiplies the points in it alone, by its weight", () => {
      const [place, pace] = getTopicWeights(quiz, ["place"]);

      expect(place).toMatchObject({ isImportant: true, points: 3 });
      expect(place.points).toBe(place.answer.weight * place.weight);
      expect(pace).toMatchObject({ isImportant: false, points: 2 });
    });
  });

  describe("given a topic without questions", () => {
    it("leaves it out", () => {
      expect(getTopicWeights({ ...quiz, questions: [] }, [])).toEqual([]);
    });
  });
});
