import { beforeEach, describe, expect, it, vi } from "vitest";

import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { quizCatalogueClientLoader } from "./quizCatalogueClientLoader";
import { quizCatalogueStore } from "./quizCatalogueStore";

vi.mock("./quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

describe("quizCatalogueClientLoader()", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("given quizzes the visit or the build has", () => {
    it("gives them without waiting for the API", async () => {
      const quizzes = getPreparedQuizEntries();

      vi.mocked(quizCatalogueStore.restore).mockResolvedValueOnce(quizzes);

      await expect(quizCatalogueClientLoader()).resolves.toBe(quizzes);
      expect(quizCatalogueStore.read).not.toHaveBeenCalled();
    });
  });

  describe("given none", () => {
    it("lets the page open without them", async () => {
      await expect(quizCatalogueClientLoader()).resolves.toBeNull();
    });
  });
});
