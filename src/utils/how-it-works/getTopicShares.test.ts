import { describe, expect, it } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { getHolidayResult } from "./getHolidayResult";
import { getTopicShares } from "./getTopicShares";

const { quiz, answers } = createHolidayExample();

describe("getTopicShares()", () => {
  describe("given no important topic", () => {
    it("gives each topic room for the points it can give", () => {
      const [place, pace] = getTopicShares(quiz, answers, [], "climber");

      expect(place).toMatchObject({ name: "Miejsce", room: 60 });
      expect(pace).toMatchObject({ name: "Tempo", room: 40, value: 50 });
    });
  });

  describe("given an important topic", () => {
    it("gives it more room, and leaves how full it is as it was", () => {
      const [before] = getTopicShares(quiz, answers, [], "climber");
      const [after] = getTopicShares(quiz, answers, ["place"], "climber");

      expect(after.room).toBeGreaterThan(before.room);
      expect(after.value).toBeCloseTo(before.value);
    });
  });

  describe("given any important topic", () => {
    it.each([[[]], [["place"]], [["pace"]]])(
      "adds up to the percent of the whole result (%j)",
      (picked) => {
        const result = getHolidayResult(quiz, answers, picked);

        for (const { id } of quiz.orientations) {
          const sum = getTopicShares(quiz, answers, picked, id).reduce(
            (total, { room, value }) => total + (room * value) / 100,
            0,
          );

          expect(sum).toBeCloseTo(result[id].value);
        }
      },
    );
  });
});
