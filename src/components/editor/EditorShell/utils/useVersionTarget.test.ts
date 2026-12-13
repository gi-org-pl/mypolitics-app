import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { VersionTarget } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";

import { useVersionTarget } from "./useVersionTarget";

const TARGET: VersionTarget = {
  surveyId: "live",
  needsOwner: true,
  publishes: true,
};

const FROM_API: Pick<QuizDraft, "id" | "status" | "source"> = {
  id: "d1",
  status: "draft",
  source: { kind: "api", ref: "live", importedAt: "2026-12-13" },
};

const storeWith = (target?: VersionTarget) => ({
  readVersionTarget: vi.fn(
    async (_id: string): Promise<VersionTarget | undefined> => target,
  ),
});

describe("useVersionTarget()", () => {
  describe("given a draft read from the API", () => {
    it("gives the quiz it can replace, as the store says", async () => {
      const store = storeWith(TARGET);
      const { result } = renderHook(() => useVersionTarget(store, FROM_API));

      await waitFor(() => expect(result.current.target).toEqual(TARGET));
      expect(store.readVersionTarget).toHaveBeenCalledWith("d1");
    });

    it("never gives the target read for another draft", async () => {
      const store = {
        readVersionTarget: vi.fn((id: string) =>
          id === "d1"
            ? Promise.resolve(TARGET)
            : new Promise<undefined>(() => undefined),
        ),
      };
      const { result, rerender } = renderHook(
        ({ draft }) => useVersionTarget(store, draft),
        { initialProps: { draft: FROM_API } },
      );

      await waitFor(() => expect(result.current.target).toEqual(TARGET));
      rerender({ draft: { ...FROM_API, id: "d2" } });

      expect(result.current.target).toBeUndefined();
    });

    it("gives nothing when the store cannot say", async () => {
      const store = {
        readVersionTarget: vi.fn(async () => {
          throw new Error("network");
        }),
      };
      const { result } = renderHook(() => useVersionTarget(store, FROM_API));

      await waitFor(() => expect(store.readVersionTarget).toHaveBeenCalled());
      expect(result.current.target).toBeUndefined();
    });
  });

  describe.each([
    ["a draft that waits for review", { ...FROM_API, status: "in_review" }],
    ["a draft from a file", { ...FROM_API, source: undefined }],
  ] as const)("given %s", (_, draft) => {
    it("asks nothing and gives nothing", () => {
      const store = storeWith(TARGET);
      const { result } = renderHook(() => useVersionTarget(store, draft));

      expect(store.readVersionTarget).not.toHaveBeenCalled();
      expect(result.current.target).toBeUndefined();
    });
  });

  describe("given a reload", () => {
    it("asks the store again and gives the new answer", async () => {
      const store = storeWith(TARGET);
      const { result } = renderHook(() => useVersionTarget(store, FROM_API));

      await waitFor(() => expect(result.current.target).toEqual(TARGET));
      store.readVersionTarget.mockResolvedValue({
        ...TARGET,
        needsOwner: false,
      });
      act(() => result.current.reload());

      await waitFor(() =>
        expect(result.current.target).toEqual({ ...TARGET, needsOwner: false }),
      );
      expect(store.readVersionTarget).toHaveBeenCalledTimes(2);
    });
  });

  describe("given a store that does not talk to the API", () => {
    it("gives nothing", () => {
      const { result } = renderHook(() => useVersionTarget({}, FROM_API));

      expect(result.current.target).toBeUndefined();
    });
  });
});
