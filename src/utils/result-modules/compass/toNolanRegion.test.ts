import { describe, expect, it } from "vitest";
import { getCompassRegion } from "@/utils/compass/region/getCompassRegion";
import {
  CONSISTENT_ANSWERS,
  CONTRADICTORY_ANSWERS,
  toDoneQuestions,
} from "@/utils/compass/region/region.fixtures";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";

import { toNolanRegion } from "./toNolanRegion";

const RESULT_ID = "57046c94-27f8-459b-9a4a-5343da31f335";

describe("toNolanRegion()", () => {
  describe("given a saved result with contradictory answers", () => {
    const result = {
      id: RESULT_ID,
      scores: {},
      answers: CONTRADICTORY_ANSWERS,
    };

    it("gives the region of its answers, seeded with its identifier", () => {
      expect(toNolanRegion(identityQuiz, result)).toEqual(
        getCompassRegion(
          identityQuiz,
          toDoneQuestions(CONTRADICTORY_ANSWERS),
          [],
          RESULT_ID,
        ),
      );
    });

    it("gives the same region every time", () => {
      expect(toNolanRegion(identityQuiz, result)).toEqual(
        toNolanRegion(identityQuiz, result),
      );
    });

    it("gives another region for another result with the same answers", () => {
      expect(toNolanRegion(identityQuiz, result)).not.toEqual(
        toNolanRegion(identityQuiz, { ...result, id: "another" }),
      );
    });
  });

  describe("given a result that is not saved", () => {
    it("seeds the draws with its answers, so it is stable too", () => {
      const result = { scores: {}, answers: CONTRADICTORY_ANSWERS };

      expect(toNolanRegion(identityQuiz, result)).not.toBeNull();
      expect(toNolanRegion(identityQuiz, result)).toEqual(
        toNolanRegion(identityQuiz, result),
      );
    });
  });

  describe("given consistent answers", () => {
    it("gives nothing, so the map draws the halo", () => {
      expect(
        toNolanRegion(identityQuiz, {
          id: RESULT_ID,
          scores: {},
          answers: CONSISTENT_ANSWERS,
        }),
      ).toBeNull();
    });
  });

  describe("given a result without answers", () => {
    it("gives nothing", () => {
      expect(
        toNolanRegion(identityQuiz, { id: RESULT_ID, scores: {}, answers: [] }),
      ).toBeNull();
    });
  });
});
