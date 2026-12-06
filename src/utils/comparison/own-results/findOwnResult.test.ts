import { describe, expect, it } from "vitest";

import { OWN_RESULTS_STORAGE_KEY } from "@/constants/storage";

import { findOwnResult } from "./findOwnResult";
import { createOwnStorage, OWN_RESULTS } from "./ownResults.fixtures";

describe("findOwnResult()", () => {
  describe("given results of the quiz handed in from this browser", () => {
    it("returns the newest", () => {
      const storage = createOwnStorage();

      storage.setItem(OWN_RESULTS_STORAGE_KEY, OWN_RESULTS);

      expect(findOwnResult(storage, "survey-a")).toBe(OWN_RESULTS[0].resultId);
      expect(findOwnResult(storage, "survey-b")).toBe(OWN_RESULTS[1].resultId);
    });
  });

  describe("given none of the quiz", () => {
    it("returns nothing", () => {
      const storage = createOwnStorage();

      storage.setItem(OWN_RESULTS_STORAGE_KEY, OWN_RESULTS);

      expect(findOwnResult(storage, "survey-c")).toBeUndefined();
      expect(findOwnResult(createOwnStorage(), "survey-a")).toBeUndefined();
    });
  });
});
