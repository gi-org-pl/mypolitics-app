import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { quizCatalogueLoader } from "@/services/api/quizCatalogueLoader";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { listedQuizzesLoader } from "./listedQuizzesLoader";

vi.mock("@/services/api/quizCatalogueLoader");

const [QUIZ] = getPreparedQuizEntries();
const withSlug = (slug: string) => ({ ...QUIZ, slug });

const quizCatalogueLoaderMock = vi.mocked(quizCatalogueLoader);

describe("listedQuizzesLoader()", () => {
  beforeEach(() => {
    quizCatalogueLoaderMock.mockReset();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("given a build that needs the list", () => {
    beforeEach(() => {
      vi.stubEnv("VITE_QUIZ_LIST_MIN", "2");
    });

    it("gives every listed quiz once, without those that have a page already", async () => {
      quizCatalogueLoaderMock.mockResolvedValue(
        ["new-quiz", "qt-2025", "Prezydencki2025", "New-Quiz", "other"].map(
          withSlug,
        ),
      );

      const quizzes = await listedQuizzesLoader();

      expect(quizzes.map(({ slug }) => slug)).toEqual(["new-quiz", "other"]);
    });

    it("leaves out a quiz with no address but its identifier", async () => {
      quizCatalogueLoaderMock.mockResolvedValue([
        withSlug(QUIZ.surveyId),
        withSlug("new-quiz"),
      ]);

      const quizzes = await listedQuizzesLoader();

      expect(quizzes.map(({ slug }) => slug)).toEqual(["new-quiz"]);
    });

    it("stops with the list", async () => {
      quizCatalogueLoaderMock.mockRejectedValue(new Error("no API"));

      await expect(listedQuizzesLoader()).rejects.toThrow("no API");
    });
  });

  describe("given a build that does not need it", () => {
    it("gives none and does not ask for the list", async () => {
      vi.stubEnv("VITE_QUIZ_LIST_MIN", "");

      await expect(listedQuizzesLoader()).resolves.toEqual([]);
      expect(quizCatalogueLoaderMock).not.toHaveBeenCalled();
    });
  });
});
