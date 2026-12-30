import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import type { DraftSummary } from "@/types/draft-store";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { useStartSources } from "./useStartSources";

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

// The API's list: two quizzes with a project and one without.
const [FIRST, SECOND, HEADLESS] = getPreparedQuizEntries();
const LISTED = [
  { ...FIRST, slug: "woda", projectId: "project-1" },
  { ...SECOND, slug: "las", projectId: "project-2" },
  { ...HEADLESS, slug: "bez-projektu", projectId: undefined },
];

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const summary = (id: string, title?: string): DraftSummary => ({
  id,
  title,
  status: "draft",
  updatedAt: "2026-12-05T12:00:00.000Z",
  questionCount: 3,
  orientationCount: 2,
});

const createStore = (list: () => Promise<DraftSummary[]>) => ({ list });

describe("useStartSources()", () => {
  beforeEach(() => {
    vi.mocked(quizCatalogueStore.read).mockResolvedValue(LISTED);
  });

  describe("given a store with no drafts", () => {
    it("lists the sample first with its counts, then the public quizzes", async () => {
      const sample = createReadySampleQuiz();
      const store = createStore(async () => []);
      const { result } = renderHook(() => useStartSources(store), { wrapper });

      await waitFor(() => expect(result.current).toHaveLength(3));

      const [first, ...rest] = result.current;

      expect(first).toEqual({
        key: "sample",
        kind: "sample",
        ref: sample.id,
        title: "Przykładowy quiz: Jakie miasto chcesz?",
        counts: {
          questions: sample.questions.length,
          orientations: sample.orientations.length,
          axes: sample.axes.length,
        },
      });
      expect(rest).toEqual([
        {
          key: "quiz:woda",
          kind: "quiz",
          ref: "project-1",
          title: readQuizText(FIRST.name, i18n),
        },
        {
          key: "quiz:las",
          kind: "quiz",
          ref: "project-2",
          title: readQuizText(SECOND.name, i18n),
        },
      ]);
    });
  });

  describe("given an API with no quiz in its list", () => {
    it("lists the sample alone", async () => {
      vi.mocked(quizCatalogueStore.read).mockResolvedValue([]);

      const store = createStore(async () => []);
      const { result } = renderHook(() => useStartSources(store), { wrapper });

      await act(async () => undefined);

      expect(result.current.map(({ key }) => key)).toEqual(["sample"]);
    });
  });

  describe("given an API that does not answer", () => {
    it("lists the sample and the drafts", async () => {
      vi.mocked(quizCatalogueStore.read).mockRejectedValue(new Error("no API"));

      const store = createStore(async () => [summary("d-1", "Pierwszy")]);
      const { result } = renderHook(() => useStartSources(store), { wrapper });

      await act(async () => undefined);

      expect(result.current.map(({ key }) => key)).toEqual([
        "sample",
        "draft:d-1",
      ]);
    });
  });

  describe("given a store with drafts", () => {
    it("lists them between the sample and the public quizzes, in the store's order", async () => {
      const store = createStore(async () => [
        summary("d-2", "Drugi"),
        summary("d-1", "Pierwszy"),
      ]);
      const { result } = renderHook(() => useStartSources(store), { wrapper });

      await waitFor(() => expect(result.current).toHaveLength(5));

      expect(result.current.map(({ key }) => key).slice(0, 3)).toEqual([
        "sample",
        "draft:d-2",
        "draft:d-1",
      ]);
      expect(result.current[1]).toEqual({
        key: "draft:d-2",
        kind: "draft",
        ref: "d-2",
        title: "Drugi",
        counts: { questions: 3, orientations: 2 },
      });
    });

    it("titles a draft without a title or with a blank one 'Bez tytułu'", async () => {
      const store = createStore(async () => [
        summary("d-1"),
        summary("d-2", "   "),
      ]);
      const { result } = renderHook(() => useStartSources(store), { wrapper });

      await waitFor(() => expect(result.current).toHaveLength(5));

      expect(result.current[1].title).toBe("Bez tytułu");
      expect(result.current[2].title).toBe("Bez tytułu");
    });
  });

  describe("given a store that cannot list its drafts", () => {
    it("leaves the drafts out", async () => {
      const list = vi.fn(() => Promise.reject(new Error("no storage")));
      const store = createStore(list);
      const { result } = renderHook(() => useStartSources(store), { wrapper });

      await waitFor(() =>
        expect(result.current.map(({ kind }) => kind)).toEqual([
          "sample",
          "quiz",
          "quiz",
        ]),
      );
      expect(list).toHaveBeenCalled();
    });
  });

  describe("given an unmounted hook", () => {
    it("does not take a late list", async () => {
      let resolve: (list: DraftSummary[]) => void = () => undefined;
      const store = createStore(
        () => new Promise<DraftSummary[]>((done) => (resolve = done)),
      );
      const { result, unmount } = renderHook(() => useStartSources(store), {
        wrapper,
      });

      unmount();
      await act(async () => resolve([summary("d-1", "Spóźniony")]));

      expect(result.current.map(({ key }) => key)).toEqual(["sample"]);
    });
  });
});
