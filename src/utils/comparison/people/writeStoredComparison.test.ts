import { describe, expect, it } from "vitest";

import { COMPARISON_STORAGE_KEY_PREFIX } from "@/constants/storage";
import { ComparisonMode } from "@/types/comparison";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { toJsonStorage } from "@/utils/storage/toJsonStorage";

import { createStoredComparison } from "./createStoredComparison";
import { FRIEND_IDS, TAKER_ID } from "./people.fixtures";
import { writeStoredComparison } from "./writeStoredComparison";

const key = `${COMPARISON_STORAGE_KEY_PREFIX}${TAKER_ID}`;
const comparison = {
  mode: ComparisonMode.Friend,
  people: [{ resultId: FRIEND_IDS[0], slot: 0, name: "Ola" }],
  isLettered: false,
};

describe("writeStoredComparison()", () => {
  describe("given a comparison with people", () => {
    it("keeps it under the key of the result", () => {
      const text = createMemoryStorage();

      writeStoredComparison(toJsonStorage(text), TAKER_ID, comparison);

      expect(JSON.parse(text.getItem(key) ?? "null")).toEqual(comparison);
    });
  });

  describe("given a comparison with nobody in it", () => {
    it("removes what was kept", () => {
      const text = createMemoryStorage();
      const storage = toJsonStorage<unknown>(text);

      writeStoredComparison(storage, TAKER_ID, comparison);
      writeStoredComparison(
        storage,
        TAKER_ID,
        createStoredComparison(ComparisonMode.Friend),
      );

      expect(text.getItem(key)).toBeNull();
    });
  });
});
