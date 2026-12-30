import { describe, expect, it } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { getHolidayAnswer } from "./getHolidayAnswer";

const [TRAIL] = createHolidayExample().quiz.questions;

describe("getHolidayAnswer()", () => {
  describe("given an answered question", () => {
    it("returns its answer", () => {
      expect(getHolidayAnswer(TRAIL, { trail: "agree" })).toMatchObject({
        text: "Częściowo za",
        weight: 1,
      });
    });
  });

  describe("given a question that was skipped or not asked yet", () => {
    it("returns none", () => {
      expect(getHolidayAnswer(TRAIL, { trail: null })).toBeUndefined();
      expect(getHolidayAnswer(TRAIL, {})).toBeUndefined();
    });
  });
});
