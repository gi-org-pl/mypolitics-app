import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminQuizProjectsOutcome } from "@/types/admin-quizzes";

import { useAdminQuizProjects } from "./useAdminQuizProjects";

const LISTED: AdminQuizProjectsOutcome = {
  kind: "listed",
  projects: [],
  hasCards: true,
};

describe("useAdminQuizProjects()", () => {
  describe("when the reading fails and is tried again", () => {
    it("has nothing while it reads, then the answer", async () => {
      const load = vi
        .fn<() => Promise<AdminQuizProjectsOutcome>>()
        .mockResolvedValueOnce({ kind: "failed" })
        .mockResolvedValueOnce(LISTED);
      const { result } = renderHook(() => useAdminQuizProjects("pl", load));

      expect(result.current.outcome).toBeUndefined();
      await waitFor(() =>
        expect(result.current.outcome).toEqual({ kind: "failed" }),
      );

      act(() => result.current.retry());

      expect(result.current.outcome).toBeUndefined();
      await waitFor(() => expect(result.current.outcome).toBe(LISTED));
    });
  });

  describe("when the language changes before the answer", () => {
    it("cancels the reading and asks in the new language", async () => {
      const load = vi
        .fn<
          (
            language: string,
            signal: AbortSignal,
          ) => Promise<AdminQuizProjectsOutcome>
        >()
        .mockResolvedValue(LISTED);
      const { rerender } = renderHook(
        ({ language }) => useAdminQuizProjects(language, load),
        { initialProps: { language: "pl" } },
      );

      rerender({ language: "en" });

      await waitFor(() => expect(load).toHaveBeenCalledTimes(2));
      expect(load.mock.calls[0][1].aborted).toBe(true);
      expect(load.mock.calls[1][0]).toBe("en");
    });
  });
});
