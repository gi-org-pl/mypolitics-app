import { describe, expect, it } from "vitest";

import { mapWithLimit } from "./mapWithLimit";

describe("mapWithLimit()", () => {
  describe("given more items than the limit", () => {
    it("runs at most that many at a time and keeps the order", async () => {
      let running = 0;
      let most = 0;

      const results = await mapWithLimit([5, 1, 3, 2, 4], 2, async (item) => {
        running += 1;
        most = Math.max(most, running);
        await new Promise((resolve) => setTimeout(resolve, item));
        running -= 1;

        return item * 10;
      });

      expect(results).toEqual([50, 10, 30, 20, 40]);
      expect(most).toBe(2);
    });
  });

  describe("given no items", () => {
    it("gives an empty list", async () => {
      expect(await mapWithLimit([], 2, async (item) => item)).toEqual([]);
    });
  });

  describe("given a call that fails", () => {
    it("fails with its error", async () => {
      await expect(
        mapWithLimit([1, 2], 2, async () => {
          throw new Error("no");
        }),
      ).rejects.toThrow("no");
    });
  });
});
