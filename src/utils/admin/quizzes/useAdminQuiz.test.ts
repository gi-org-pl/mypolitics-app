import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminQuizState } from "@/types/admin";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useAdminQuiz } from "./useAdminQuiz";

type Loaded = Exclude<AdminQuizState, { kind: "loading" }>;

const READY: Extract<Loaded, { kind: "ready" }> = {
  kind: "ready",
  status: "READY_FOR_REVIEW",
  details: { survey: createSurvey(), isPublic: true, slugs: [] },
  tags: [],
};

describe("useAdminQuiz()", () => {
  describe("while the quiz is read", () => {
    it("is loading", () => {
      const { result } = renderHook(() =>
        useAdminQuiz("s1", "pl", () => new Promise(() => {})),
      );

      expect(result.current.state).toEqual({ kind: "loading" });
    });
  });

  describe("given the quiz", () => {
    it("asks for it in the language and is ready", async () => {
      const load = vi.fn(() => Promise.resolve(READY));
      const { result } = renderHook(() => useAdminQuiz("s1", "en", load));

      await waitFor(() => expect(result.current.state).toEqual(READY));
      expect(load).toHaveBeenCalledWith("s1", "en", expect.any(AbortSignal));
    });
  });

  describe("when a move changed the status", () => {
    it("takes the status and the note in place", async () => {
      const load = vi.fn(() => Promise.resolve(READY));
      const { result } = renderHook(() => useAdminQuiz("s1", "pl", load));

      await waitFor(() => expect(result.current.state.kind).toBe("ready"));
      act(() =>
        result.current.applyChange({ status: "DRAFT", reviewNote: "Popraw." }),
      );

      expect(result.current.state).toMatchObject({
        kind: "ready",
        status: "DRAFT",
        reviewNote: "Popraw.",
      });
      expect(load).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the owner changes", () => {
    it("changes it in place, without reading the quiz again", async () => {
      const load = vi.fn(async () => READY);
      const { result } = renderHook(() => useAdminQuiz("s1", "pl", load));

      await waitFor(() => expect(result.current.state.kind).toBe("ready"));
      act(() => result.current.applyOwner("acc-2"));

      expect(result.current.state).toMatchObject({ ownerAccountId: "acc-2" });

      act(() => result.current.applyOwner(undefined));

      expect(result.current.state).toMatchObject({ ownerAccountId: undefined });
      expect(load).toHaveBeenCalledTimes(1);
    });

    it("changes nothing before the quiz is read", () => {
      const { result } = renderHook(() =>
        useAdminQuiz("s1", "pl", () => new Promise(() => {})),
      );

      act(() => result.current.applyOwner("acc-2"));

      expect(result.current.state).toEqual({ kind: "loading" });
    });
  });

  describe("when the quiz is made public", () => {
    it("changes its visibility and nothing else", async () => {
      const load = vi.fn(async () => ({
        ...READY,
        details: { ...READY.details, isPublic: false },
      }));
      const { result } = renderHook(() => useAdminQuiz("s1", "pl", load));

      act(() => result.current.applyPublic());
      expect(result.current.state).toEqual({ kind: "loading" });

      await waitFor(() => expect(result.current.state.kind).toBe("ready"));
      act(() => result.current.applyPublic());

      expect(result.current.state).toEqual(READY);
      expect(load).toHaveBeenCalledTimes(1);
    });
  });

  describe("when a change comes before the quiz", () => {
    it("changes nothing", () => {
      const { result } = renderHook(() =>
        useAdminQuiz("s1", "pl", () => new Promise(() => {})),
      );

      act(() => result.current.applyChange({ status: "PUBLISHED" }));

      expect(result.current.state).toEqual({ kind: "loading" });
    });
  });

  describe("when reloaded", () => {
    it("reads the quiz again", async () => {
      const load = vi
        .fn<() => Promise<Loaded>>()
        .mockResolvedValueOnce({ kind: "failed" })
        .mockResolvedValueOnce(READY);
      const { result } = renderHook(() => useAdminQuiz("s1", "pl", load));

      await waitFor(() =>
        expect(result.current.state).toEqual({ kind: "failed" }),
      );
      act(() => result.current.reload());

      await waitFor(() => expect(result.current.state).toEqual(READY));
    });
  });

  describe("when its type was saved", () => {
    it("changes the type in place", async () => {
      const load = vi.fn(async () => READY);
      const { result } = renderHook(() => useAdminQuiz("s1", "pl", load));

      act(() => result.current.applyType("OFFICIAL"));

      expect(result.current.state).toEqual({ kind: "loading" });

      await waitFor(() => expect(result.current.state.kind).toBe("ready"));
      act(() => result.current.applyType("OFFICIAL"));

      expect(result.current.state).toMatchObject({ type: "OFFICIAL" });
      expect(load).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the view goes away", () => {
    it("cancels the reading", () => {
      let signal: AbortSignal | undefined;
      const { unmount } = renderHook(() =>
        useAdminQuiz("s1", "pl", (_, __, received) => {
          signal = received;

          return new Promise(() => {});
        }),
      );

      unmount();

      expect(signal?.aborted).toBe(true);
    });
  });
});
