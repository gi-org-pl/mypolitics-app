import { describe, expect, it } from "vitest";

import { OWN_RESULTS_LIMIT } from "@/constants/comparison";
import { OWN_RESULTS_STORAGE_KEY } from "@/constants/storage";

import { createOwnStorage, OWN_RESULTS } from "./ownResults.fixtures";
import { readOwnResults } from "./readOwnResults";
import { rememberOwnResult } from "./rememberOwnResult";

const toId = (index: number) =>
  `00000000-0000-4000-8000-${String(index).padStart(12, "0")}`;

describe("rememberOwnResult()", () => {
  describe("given nothing kept yet", () => {
    it("keeps the result alone", () => {
      const storage = createOwnStorage();

      rememberOwnResult(storage, OWN_RESULTS[0]);

      expect(readOwnResults(storage)).toEqual([OWN_RESULTS[0]]);
    });
  });

  describe("given results kept before", () => {
    it("keeps the new one first", () => {
      const storage = createOwnStorage();

      storage.setItem(OWN_RESULTS_STORAGE_KEY, OWN_RESULTS.slice(0, 2));
      rememberOwnResult(storage, OWN_RESULTS[2]);

      expect(readOwnResults(storage)).toEqual([
        OWN_RESULTS[2],
        OWN_RESULTS[0],
        OWN_RESULTS[1],
      ]);
    });

    it("moves a result kept before to the front, once, in lower case", () => {
      const storage = createOwnStorage();

      storage.setItem(OWN_RESULTS_STORAGE_KEY, OWN_RESULTS);
      rememberOwnResult(storage, {
        ...OWN_RESULTS[1],
        resultId: OWN_RESULTS[1].resultId.toUpperCase(),
      });

      expect(readOwnResults(storage)).toEqual([
        OWN_RESULTS[1],
        OWN_RESULTS[0],
        OWN_RESULTS[2],
      ]);
    });
  });

  describe("given the limit kept already", () => {
    it("forgets the oldest", () => {
      const storage = createOwnStorage();
      const kept = Array.from({ length: OWN_RESULTS_LIMIT }, (_, index) => ({
        surveyId: "survey-a",
        resultId: toId(index),
      }));

      storage.setItem(OWN_RESULTS_STORAGE_KEY, kept);
      rememberOwnResult(storage, OWN_RESULTS[0]);

      const read = readOwnResults(storage);

      expect(read).toHaveLength(OWN_RESULTS_LIMIT);
      expect(read[0]).toEqual(OWN_RESULTS[0]);
      expect(read.at(-1)).toEqual(kept.at(-2));
    });
  });
});
