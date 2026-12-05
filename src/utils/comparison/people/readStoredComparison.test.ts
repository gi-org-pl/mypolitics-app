import { describe, expect, it } from "vitest";

import { COMPARISON_STORAGE_KEY_PREFIX } from "@/constants/storage";
import { ComparisonMode } from "@/types/comparison";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { toJsonStorage } from "@/utils/storage/toJsonStorage";

import { FRIEND_IDS, TAKER_ID } from "./people.fixtures";
import { readStoredComparison } from "./readStoredComparison";

const comparison = {
  mode: ComparisonMode.Friend,
  people: [{ resultId: FRIEND_IDS[0], slot: 0 }],
  isLettered: false,
};

describe("readStoredComparison()", () => {
  describe("given a comparison kept for the result", () => {
    it("returns it", () => {
      const storage = toJsonStorage<unknown>(createMemoryStorage());

      storage.setItem(
        `${COMPARISON_STORAGE_KEY_PREFIX}${TAKER_ID}`,
        comparison,
      );

      expect(readStoredComparison(storage, TAKER_ID)).toEqual(comparison);
    });
  });

  describe("given nothing kept for the result", () => {
    it("returns nothing", () => {
      expect(
        readStoredComparison(toJsonStorage(createMemoryStorage()), TAKER_ID),
      ).toBeUndefined();
    });
  });

  describe("given something else kept under the key", () => {
    it("returns nothing", () => {
      const text = createMemoryStorage();

      text.setItem(`${COMPARISON_STORAGE_KEY_PREFIX}${TAKER_ID}`, "{broken");

      expect(
        readStoredComparison(toJsonStorage(text), TAKER_ID),
      ).toBeUndefined();
    });
  });
});
