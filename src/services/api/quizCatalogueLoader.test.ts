import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

const getQuizCatalogue = vi.fn();
const getRequiredQuizCatalogue = vi.fn();

vi.mock("@/services/api/client/getQuizCatalogue", () => ({
  getQuizCatalogue,
}));
vi.mock("@/services/api/client/getRequiredQuizCatalogue", () => ({
  getRequiredQuizCatalogue,
}));

// Each test is a build of its own: the loader keeps what one build read.
const loadModules = async () => {
  vi.resetModules();

  const [{ quizCatalogueLoader }, { loader }] = await Promise.all([
    import("./quizCatalogueLoader"),
    import("@/pages/quiz-catalogue[.]json"),
  ]);

  return { quizCatalogueLoader, loader };
};

describe("quizCatalogueLoader()", () => {
  beforeEach(() => {
    getQuizCatalogue.mockReset();
    getRequiredQuizCatalogue.mockReset();
    vi.stubEnv("VITE_QUIZ_LIST_MIN", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("given an API that answers the build", () => {
    it("reads the list once for every page and for the file of the build", async () => {
      const quizzes = getPreparedQuizEntries();

      getQuizCatalogue.mockResolvedValue(quizzes);
      const { quizCatalogueLoader, loader } = await loadModules();

      await expect(quizCatalogueLoader()).resolves.toBe(quizzes);
      await expect(quizCatalogueLoader()).resolves.toBe(quizzes);
      await expect((await loader()).json()).resolves.toEqual(quizzes);
      expect(getQuizCatalogue).toHaveBeenCalledTimes(1);

      const [language, loadKnown] = getQuizCatalogue.mock.calls[0];

      expect(language).toBe("pl");
      await expect(loadKnown()).resolves.toBeUndefined();
    });
  });

  describe("given an API that does not", () => {
    it("leaves the pages and the file without the list", async () => {
      getQuizCatalogue.mockRejectedValue(new Error("no API"));
      const { quizCatalogueLoader, loader } = await loadModules();

      await expect(quizCatalogueLoader()).resolves.toBeNull();
      await expect((await loader()).json()).resolves.toBeNull();
    });
  });

  describe("given a build that needs the list", () => {
    beforeEach(() => {
      vi.stubEnv("VITE_QUIZ_LIST_MIN", "24");
    });

    it("reads a list of at least that many quizzes, once", async () => {
      const quizzes = getPreparedQuizEntries();

      getRequiredQuizCatalogue.mockResolvedValue(quizzes);
      const { quizCatalogueLoader } = await loadModules();

      await expect(quizCatalogueLoader()).resolves.toBe(quizzes);
      await expect(quizCatalogueLoader()).resolves.toBe(quizzes);
      expect(getRequiredQuizCatalogue).toHaveBeenCalledExactlyOnceWith(
        24,
        "pl",
      );
      expect(getQuizCatalogue).not.toHaveBeenCalled();
    });

    it("stops when the list cannot be read", async () => {
      getRequiredQuizCatalogue.mockRejectedValue(new Error("no API"));
      const { quizCatalogueLoader, loader } = await loadModules();

      await expect(quizCatalogueLoader()).rejects.toThrow("no API");
      await expect(loader()).rejects.toThrow("no API");
    });
  });
});
