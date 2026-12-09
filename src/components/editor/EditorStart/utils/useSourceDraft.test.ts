import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { ApiReadResult } from "@/services/draft-store/utils/api-import/readSurveyFromApi";
import type { DraftLoadResult } from "@/types/draft-store";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import type { StartSource } from "../EditorStart.types";
import { useSourceDraft } from "./useSourceDraft";

type Source = Pick<StartSource, "kind" | "ref">;

const DRAFT: Source = { kind: "draft", ref: "d-1" };
const QUIZ: Source = { kind: "quiz", ref: "project-1" };
const SAMPLE: Source = { kind: "sample", ref: "s" };

const createDeferred = <T>() => {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((done, fail) => {
    resolve = done;
    reject = fail;
  });

  return { promise, resolve, reject };
};

const createStore = (load: (id: string) => Promise<DraftLoadResult>) => ({
  load: vi.fn(load),
});

describe("useSourceDraft()", () => {
  describe("given no source", () => {
    it("is idle", () => {
      const store = createMemoryDraftStore();
      const { result } = renderHook(() => useSourceDraft(undefined, store));

      expect(result.current).toEqual({ status: "idle" });
    });

    it("goes back to idle when the source is taken away", async () => {
      const store = createMemoryDraftStore();
      const { result, rerender } = renderHook(
        ({ source }: { source?: Source }) => useSourceDraft(source, store),
        { initialProps: { source: SAMPLE as Source | undefined } },
      );

      await waitFor(() => expect(result.current.status).toBe("ready"));
      rerender({ source: undefined });

      expect(result.current).toEqual({ status: "idle" });
    });
  });

  describe("given the sample", () => {
    it("is ready at once, without reading the store", async () => {
      const store = createStore(async () => ({
        ok: false,
        error: "not-found",
      }));
      const source: Source = { kind: "sample", ref: "s" };
      const { result } = renderHook(() => useSourceDraft(source, store));

      await waitFor(() => expect(result.current.status).toBe("ready"));
      expect(store.load).not.toHaveBeenCalled();
    });
  });

  describe("given a draft of the store", () => {
    it("is loading, then ready with the loaded draft", async () => {
      const draft = createTestDraft();
      const reply = createDeferred<DraftLoadResult>();
      const store = createStore(() => reply.promise);
      const { result } = renderHook(() => useSourceDraft(DRAFT, store));

      await waitFor(() => expect(result.current.status).toBe("loading"));
      expect(store.load).toHaveBeenCalledWith("d-1");

      await act(async () => reply.resolve({ ok: true, draft }));

      expect(result.current).toEqual({ status: "ready", draft });
    });

    it("is failed when the store cannot load it", async () => {
      const store = createStore(async () => ({
        ok: false,
        error: "not-found",
      }));
      const { result } = renderHook(() => useSourceDraft(DRAFT, store));

      await waitFor(() => expect(result.current.status).toBe("failed"));
    });

    it("is failed when the store rejects", async () => {
      const store = createStore(() => Promise.reject(new Error("boom")));
      const { result } = renderHook(() => useSourceDraft(DRAFT, store));

      await waitFor(() => expect(result.current.status).toBe("failed"));
    });
  });

  describe("given a public quiz", () => {
    it("reads it with readProject by its project id", async () => {
      const draft = createTestDraft();
      const readProject = vi.fn(
        async (): Promise<ApiReadResult> => ({ ok: true, draft }),
      );
      const store = createStore(async () => ({
        ok: false,
        error: "not-found",
      }));
      const { result } = renderHook(() =>
        useSourceDraft(QUIZ, store, readProject),
      );

      await waitFor(() => expect(result.current.status).toBe("ready"));
      expect(readProject).toHaveBeenCalledWith("project-1");
      expect(store.load).not.toHaveBeenCalled();
    });

    it("is failed when the API does not know it", async () => {
      const readProject = async (): Promise<ApiReadResult> => ({
        ok: false,
        error: "not-found",
      });
      const store = createMemoryDraftStore();
      const { result } = renderHook(() =>
        useSourceDraft(QUIZ, store, readProject),
      );

      await waitFor(() => expect(result.current.status).toBe("failed"));
    });
  });

  describe("given a reply that comes after the source changed", () => {
    it("ignores a late result", async () => {
      const late = createDeferred<DraftLoadResult>();
      const store = createStore((id) =>
        id === "d-1"
          ? late.promise
          : Promise.resolve({ ok: false, error: "not-found" }),
      );
      const { result, rerender } = renderHook(
        ({ source }: { source: Source }) => useSourceDraft(source, store),
        { initialProps: { source: DRAFT } },
      );

      await waitFor(() => expect(result.current.status).toBe("loading"));
      rerender({ source: { kind: "draft", ref: "d-2" } });
      await waitFor(() => expect(result.current.status).toBe("failed"));

      await act(async () =>
        late.resolve({ ok: true, draft: createTestDraft() }),
      );

      expect(result.current).toEqual({ status: "failed" });
    });

    it("ignores a late rejection", async () => {
      const late = createDeferred<DraftLoadResult>();
      const store = createStore((id) =>
        id === "d-1"
          ? late.promise
          : Promise.resolve({ ok: true, draft: createTestDraft() }),
      );
      const { result, rerender } = renderHook(
        ({ source }: { source: Source }) => useSourceDraft(source, store),
        { initialProps: { source: DRAFT } },
      );

      await waitFor(() => expect(result.current.status).toBe("loading"));
      rerender({ source: { kind: "draft", ref: "d-2" } });
      await waitFor(() => expect(result.current.status).toBe("ready"));

      await act(async () => late.reject(new Error("late")));

      expect(result.current.status).toBe("ready");
    });
  });
});
