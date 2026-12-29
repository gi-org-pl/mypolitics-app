import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { getHeroQuizSlug } from "@/services/api/client/getHeroQuizSlug";
import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { useHeroQuizSlug } from "./useHeroQuizSlug";

vi.mock("@/services/api/client/getHeroQuizSlug");
vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

const KNOWN: QuizListEntry[] = [
  {
    ...createCatalogueQuiz({ slug: "known", specialTags: ["hero"] }),
    name: "Znany quiz",
    surveyId: "survey",
    hasDetails: true,
  },
];

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const readHero = (isNeeded = true) =>
  renderHook(() => useHeroQuizSlug({ isNeeded }), { wrapper }).result;

describe("useHeroQuizSlug()", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  describe("given an API that answers", () => {
    it("is not read until then, then has the slug of the API and not the known one", async () => {
      vi.mocked(getHeroQuizSlug).mockResolvedValueOnce("tagged-now");

      const result = readHero();

      expect(result.current).toEqual({ isRead: false });
      await waitFor(() =>
        expect(result.current).toEqual({ isRead: true, slug: "tagged-now" }),
      );
      expect(quizCatalogueStore.restore).not.toHaveBeenCalled();
    });
  });

  describe("given an API that fails", () => {
    it("has the hero of the list known so far", async () => {
      vi.mocked(getHeroQuizSlug).mockRejectedValueOnce(new Error("no API"));
      vi.mocked(quizCatalogueStore.restore).mockResolvedValueOnce(KNOWN);

      const result = readHero();

      await waitFor(() =>
        expect(result.current).toEqual({ isRead: true, slug: "known" }),
      );
    });

    it("has no quiz when no list is known", async () => {
      vi.mocked(getHeroQuizSlug).mockRejectedValue(new Error("no API"));

      const result = readHero();

      await waitFor(() =>
        expect(result.current).toEqual({ isRead: true, slug: undefined }),
      );
    });
  });

  describe("while the slug is not needed", () => {
    it("asks for nothing", () => {
      expect(readHero(false).current).toEqual({ isRead: false });
      expect(getHeroQuizSlug).not.toHaveBeenCalled();
    });
  });
});
