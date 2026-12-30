import { describe, expect, it } from "vitest";

import { OWN_RESULTS_STORAGE_KEY } from "@/constants/storage";

import { getFinishedQuizIds } from "./getFinishedQuizIds";
import { createOwnStorage, OWN_RESULTS } from "./ownResults.fixtures";

describe("getFinishedQuizIds()", () => {
  describe("given results handed in from this browser", () => {
    it("names each of their quizzes once", () => {
      const storage = createOwnStorage();

      storage.setItem(OWN_RESULTS_STORAGE_KEY, OWN_RESULTS);

      expect([...getFinishedQuizIds(storage)]).toEqual([
        "survey-a",
        "survey-b",
      ]);
    });
  });

  describe("given none", () => {
    it("names no quiz", () => {
      expect(getFinishedQuizIds(createOwnStorage()).size).toBe(0);
    });
  });
});
