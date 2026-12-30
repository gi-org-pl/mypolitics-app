import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { useQuizCatalogue } from "./useQuizCatalogue";

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

const store = vi.mocked(quizCatalogueStore);

const list = (slug: string): QuizListEntry[] => [
  { ...createCatalogueQuiz({ slug }), surveyId: slug, hasDetails: true },
];
const SEED = list("seed");
const FRESH = list("fresh");

const render = (seed?: QuizListEntry[] | null) =>
  renderHook(() => useQuizCatalogue(seed), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <I18nProvider i18n={i18n}>{children}</I18nProvider>
    ),
  }).result;

describe("useQuizCatalogue()", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("given a page that came with quizzes", () => {
    it("opens with them, hands them to the store and shows the API's once read", async () => {
      store.read.mockResolvedValueOnce(FRESH);
      const result = render(SEED);

      expect(result.current).toMatchObject({ status: "ready", quizzes: SEED });
      expect(store.keep).toHaveBeenCalledWith(i18n.locale, SEED);
      await waitFor(() => expect(result.current.quizzes).toEqual(FRESH));
    });

    it("keeps their places when the API answers with other scores", async () => {
      const place = { score: 50, completions: 10 };
      const seed = [{ ...SEED[0], ranking: place }];

      store.read.mockResolvedValueOnce([
        { ...SEED[0], takers: 12, ranking: { score: 80, completions: 12 } },
        ...FRESH,
      ]);
      const result = render(seed);

      await waitFor(() => expect(result.current.quizzes).toHaveLength(2));
      expect(result.current.quizzes[0]).toMatchObject({
        takers: 12,
        ranking: place,
      });
    });

    it("keeps them when the API fails", async () => {
      store.read.mockRejectedValueOnce(new Error("no API"));
      const result = render(SEED);

      await act(async () => {});

      expect(result.current).toMatchObject({ status: "ready", quizzes: SEED });
    });
  });

  describe("given a page that came with an empty list", () => {
    it("is loading until the API answers with quizzes", async () => {
      store.read.mockResolvedValueOnce(FRESH);
      const result = render([]);

      expect(result.current).toMatchObject({ status: "loading", quizzes: [] });
      await waitFor(() =>
        expect(result.current).toMatchObject({
          status: "ready",
          quizzes: FRESH,
        }),
      );
    });

    it("is loading until the API answers that there are none", async () => {
      store.read.mockResolvedValueOnce([]);
      const result = render([]);

      expect(result.current.status).toBe("loading");
      await waitFor(() =>
        expect(result.current).toMatchObject({ status: "ready", quizzes: [] }),
      );
    });

    it("fails when the API does", async () => {
      store.read.mockRejectedValueOnce(new Error("no API"));
      const result = render([]);

      expect(result.current.status).toBe("loading");
      await waitFor(() => expect(result.current.status).toBe("failed"));
    });

    it("has none at once when the API has said so in this visit", () => {
      store.peek.mockReturnValueOnce([]);

      expect(render([]).current).toMatchObject({
        status: "ready",
        quizzes: [],
      });
    });
  });

  describe("given a page without quizzes", () => {
    it("shows those the visit knows at once", () => {
      store.peek.mockReturnValueOnce(SEED);

      expect(render().current.quizzes).toBe(SEED);
    });

    it("shows those of the build until the API answers", async () => {
      store.restore.mockResolvedValueOnce(SEED);
      const result = render(null);

      expect(result.current).toMatchObject({ status: "loading", quizzes: [] });
      await waitFor(() => expect(result.current.quizzes).toBe(SEED));
    });

    it("fails when nothing could be read, and reads again when asked", async () => {
      store.read.mockRejectedValueOnce(new Error("no API"));
      const result = render(null);

      await waitFor(() => expect(result.current.status).toBe("failed"));

      store.read.mockResolvedValueOnce(FRESH);
      act(() => result.current.retry());

      expect(result.current.status).toBe("loading");
      await waitFor(() => expect(result.current.quizzes).toBe(FRESH));
    });
  });
});
