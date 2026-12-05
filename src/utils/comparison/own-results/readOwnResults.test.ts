import { describe, expect, it } from "vitest";

import { OWN_RESULTS_STORAGE_KEY } from "@/constants/storage";

import { createOwnStorage, OWN_RESULTS } from "./ownResults.fixtures";
import { readOwnResults } from "./readOwnResults";

describe("readOwnResults()", () => {
  describe("given results kept by this app", () => {
    it("returns them in the order kept", () => {
      const storage = createOwnStorage();

      storage.setItem(OWN_RESULTS_STORAGE_KEY, OWN_RESULTS);

      expect(readOwnResults(storage)).toEqual(OWN_RESULTS);
    });
  });

  describe("given nothing kept", () => {
    it("returns none", () => {
      expect(readOwnResults(createOwnStorage())).toEqual([]);
    });
  });

  describe("given items that are not results among them", () => {
    it("leaves those items out", () => {
      const storage = createOwnStorage();

      storage.setItem(OWN_RESULTS_STORAGE_KEY, [
        { surveyId: "a", resultId: "Ola" },
        OWN_RESULTS[0],
        { resultId: OWN_RESULTS[1].resultId },
        null,
      ]);

      expect(readOwnResults(storage)).toEqual([OWN_RESULTS[0]]);
    });
  });

  describe("given something else kept under the key", () => {
    it.each([
      ["a text", "results"],
      ["an object", { resultId: OWN_RESULTS[0].resultId }],
    ])("returns none for %s", (_, value) => {
      const storage = createOwnStorage();

      storage.setItem(OWN_RESULTS_STORAGE_KEY, value);

      expect(readOwnResults(storage)).toEqual([]);
    });
  });
});
