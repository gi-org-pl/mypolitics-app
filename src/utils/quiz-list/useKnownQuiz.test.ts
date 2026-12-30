import { afterEach, describe, expect, it, vi } from "vitest";

import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useKnownQuiz } from "./useKnownQuiz";

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

const KNOWN: QuizListEntry = {
  ...createCatalogueQuiz({ slug: "qt-2025" }),
  surveyId: "survey",
  hasDetails: true,
};

const readKnown = (slug: string) =>
  renderHookWithI18n(() => useKnownQuiz(slug)).result.current;

describe("useKnownQuiz()", () => {
  afterEach(() => {
    vi.mocked(quizCatalogueStore.peek).mockReset();
  });

  describe("given quizzes that a list of this visit has read", () => {
    it.each(["qt-2025", "QT-2025"])("knows the quiz of %s", (slug) => {
      vi.mocked(quizCatalogueStore.peek).mockReturnValue([KNOWN]);

      expect(readKnown(slug)).toBe(KNOWN);
      expect(quizCatalogueStore.peek).toHaveBeenCalledWith("pl");
    });

    it("knows no quiz that is not among them", () => {
      vi.mocked(quizCatalogueStore.peek).mockReturnValue([KNOWN]);

      expect(readKnown("test-filozoficzny")).toBeUndefined();
    });
  });

  describe("given the first page of a visit", () => {
    it("knows no quiz and asks for none", () => {
      expect(readKnown("qt-2025")).toBeUndefined();
      expect(quizCatalogueStore.read).not.toHaveBeenCalled();
    });
  });
});
