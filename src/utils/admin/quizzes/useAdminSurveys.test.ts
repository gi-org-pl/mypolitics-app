import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminSurveysOutcome } from "@/types/admin";

import { useAdminSurveys } from "./useAdminSurveys";

const LISTED: AdminSurveysOutcome = {
  kind: "listed",
  surveys: [{ id: "a", title: "Quiz A", status: "READY_FOR_REVIEW" }],
};

describe("useAdminSurveys()", () => {
  describe("while the list is read", () => {
    it("has no outcome", () => {
      const { result } = renderHook(() =>
        useAdminSurveys(() => new Promise(() => {})),
      );

      expect(result.current.outcome).toBeUndefined();
    });
  });

  describe("given the list", () => {
    it("is the outcome", async () => {
      const load = () => Promise.resolve(LISTED);
      const { result } = renderHook(() => useAdminSurveys(load));

      await waitFor(() => expect(result.current.outcome).toEqual(LISTED));
    });
  });

  describe("when retried", () => {
    it("reads the list again", async () => {
      const load = vi
        .fn<(signal: AbortSignal) => Promise<AdminSurveysOutcome>>()
        .mockResolvedValueOnce({ kind: "failed" })
        .mockResolvedValueOnce(LISTED);
      const { result } = renderHook(() => useAdminSurveys(load));

      await waitFor(() =>
        expect(result.current.outcome).toEqual({ kind: "failed" }),
      );
      act(() => result.current.retry());

      await waitFor(() => expect(result.current.outcome).toEqual(LISTED));
      expect(load).toHaveBeenCalledTimes(2);
    });
  });

  describe("when the component goes away", () => {
    it("cancels the reading", () => {
      let signal: AbortSignal | undefined;
      const load = (received: AbortSignal) => {
        signal = received;

        return new Promise<AdminSurveysOutcome>(() => {});
      };
      const { unmount } = renderHook(() => useAdminSurveys(load));

      unmount();

      expect(signal?.aborted).toBe(true);
    });
  });
});
