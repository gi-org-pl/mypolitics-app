import { describe, expect, it, vi } from "vitest";

import { createSilentQuizCatalogueStore } from "./createSilentQuizCatalogueStore";

describe("createSilentQuizCatalogueStore()", () => {
  describe("given an API that never answers", () => {
    it("knows no quizzes and leaves the reading open", async () => {
      const store = createSilentQuizCatalogueStore();
      const onRead = vi.fn();

      store.read("pl").finally(onRead);

      expect(store.peek("pl")).toBeUndefined();
      await expect(store.restore("pl")).resolves.toBeUndefined();
      expect(onRead).not.toHaveBeenCalled();
    });
  });
});
