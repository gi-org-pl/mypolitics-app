import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { QUIZ_HEADS } from "@/constants/page-heads";
import { QUIZ_PROJECT_IDS } from "@/constants/quiz";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { DraftSummary } from "@/types/draft-store";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import { useStartSources } from "./useStartSources";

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
  describe("given a store with no drafts", () => {
    it("lists the sample first with its counts, then the public quizzes", async () => {
      const sample = createReadySampleQuiz();
      const store = createStore(async () => []);
      const { result } = renderHook(() => useStartSources(store), { wrapper });

      await waitFor(() => expect(result.current.length).toBeGreaterThan(0));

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
      expect(rest.map(({ key }) => key)).toEqual(
        Object.keys(QUIZ_PROJECT_IDS).map((slug) => `quiz:${slug}`),
      );
      expect(rest[0]).toEqual({
        key: "quiz:mypolitics",
        kind: "quiz",
        ref: QUIZ_PROJECT_IDS.mypolitics,
        title: "Test poglądów politycznych",
      });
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

      await waitFor(() => expect(list).toHaveBeenCalled());

      expect(result.current.map(({ kind }) => kind)).toEqual([
        "sample",
        ...Object.keys(QUIZ_PROJECT_IDS).map(() => "quiz"),
      ]);
    });
  });

  describe("given the in-memory store", () => {
    it("titles each public quiz from its page head", async () => {
      const store = createMemoryDraftStore();
      const { result } = renderHook(() => useStartSources(store), { wrapper });

      await waitFor(() => expect(result.current.length).toBeGreaterThan(0));

      const quizzes = result.current.filter(({ kind }) => kind === "quiz");

      expect(quizzes.map(({ title }) => title)).toEqual(
        Object.keys(QUIZ_PROJECT_IDS).map((slug) =>
          i18n._(QUIZ_HEADS[slug].title),
        ),
      );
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

      expect(result.current).toHaveLength(3);
    });
  });

  describe("given a public quiz with no page head", () => {
    it("titles it with its slug", async () => {
      const store = createMemoryDraftStore();

      QUIZ_PROJECT_IDS.headless = "project-headless";

      try {
        const { result } = renderHook(() => useStartSources(store), {
          wrapper,
        });

        await waitFor(() => expect(result.current.length).toBeGreaterThan(0));

        expect(result.current.at(-1)).toMatchObject({
          key: "quiz:headless",
          title: "headless",
        });
      } finally {
        delete QUIZ_PROJECT_IDS.headless;
      }
    });
  });
});
