import { describe, expect, it } from "vitest";

import { OWN_RESULTS_STORAGE_KEY } from "@/constants/storage";

import { isOwnResult } from "./isOwnResult";
import { createOwnStorage, OWN_RESULTS } from "./ownResults.fixtures";

describe("isOwnResult()", () => {
  describe("given a result handed in from this browser", () => {
    it("returns true, whatever the letter case", () => {
      const storage = createOwnStorage();

      storage.setItem(OWN_RESULTS_STORAGE_KEY, OWN_RESULTS);

      expect(isOwnResult(storage, OWN_RESULTS[1].resultId)).toBe(true);
      expect(isOwnResult(storage, OWN_RESULTS[1].resultId.toUpperCase())).toBe(
        true,
      );
    });
  });

  describe("given any other result", () => {
    it("returns false", () => {
      const storage = createOwnStorage();

      storage.setItem(OWN_RESULTS_STORAGE_KEY, OWN_RESULTS);

      expect(isOwnResult(storage, "3f0c2a52-6f7b-4d53-9a55-0d5f1b9f3c11")).toBe(
        false,
      );
      expect(isOwnResult(createOwnStorage(), OWN_RESULTS[0].resultId)).toBe(
        false,
      );
    });
  });
});
