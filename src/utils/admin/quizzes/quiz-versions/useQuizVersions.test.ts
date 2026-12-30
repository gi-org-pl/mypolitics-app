import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { SurveyReviewStatus } from "@/types/admin";
import type { AdminQuizVersion } from "@/types/admin-versions";

import { readQuizVersions } from "./readQuizVersions";
import { useQuizVersions } from "./useQuizVersions";

vi.mock("./readQuizVersions");

const VERSION: AdminQuizVersion = {
  id: "a",
  number: 1,
  status: "PUBLISHED",
  previousVersionId: null,
  createdAt: "2026-12-01",
  isLive: true,
};

type Load = (
  projectId: string,
  signal: AbortSignal,
) => Promise<AdminQuizVersion[]>;

describe("useQuizVersions()", () => {
  describe("given no loader", () => {
    it("reads the versions of the project from the API", async () => {
      vi.mocked(readQuizVersions).mockResolvedValue([VERSION]);
      const { result } = renderHook(() =>
        useQuizVersions("project-1", "PUBLISHED"),
      );

      await waitFor(() => expect(result.current).toEqual([VERSION]));
      expect(readQuizVersions).toHaveBeenCalledWith(
        expect.anything(),
        "project-1",
        expect.any(AbortSignal),
      );
    });
  });

  describe("given a quiz without a project", () => {
    it("reads nothing", () => {
      const load = vi.fn<Load>();
      const { result } = renderHook(() =>
        useQuizVersions(undefined, undefined, load),
      );

      expect(load).not.toHaveBeenCalled();
      expect(result.current).toEqual([]);
    });
  });

  describe("when the status of the quiz changes", () => {
    it("reads the versions again", async () => {
      const load = vi.fn<Load>().mockResolvedValue([VERSION]);
      const { rerender } = renderHook(
        ({ status }) => useQuizVersions("project-1", status, load),
        {
          initialProps: { status: "READY_FOR_REVIEW" as SurveyReviewStatus },
        },
      );

      await act(async () => {});
      rerender({ status: "PUBLISHED" });

      await waitFor(() => expect(load).toHaveBeenCalledTimes(2));
    });
  });

  describe("given a loader that throws", () => {
    it("has none", async () => {
      const load = vi.fn<Load>().mockRejectedValue(new Error("network"));
      const { result } = renderHook(() =>
        useQuizVersions("project-1", "DRAFT", load),
      );

      await act(async () => {});
      expect(result.current).toEqual([]);
    });
  });
});
