import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { DailySolvesOutcome } from "@/types/admin-statistics";

import { useDailySolves } from "./useDailySolves";

const READ: DailySolvesOutcome = {
  kind: "read",
  report: { to: "2026-12-30T10:00:00.000Z", series: [] },
};

describe("useDailySolves()", () => {
  it("has nothing while it reads again after a failure, then the answer", async () => {
    const load = vi
      .fn<() => Promise<DailySolvesOutcome>>()
      .mockResolvedValueOnce({ kind: "failed" })
      .mockResolvedValueOnce(READ);
    const { result } = renderHook(() => useDailySolves(load));

    await waitFor(() =>
      expect(result.current.outcome).toEqual({ kind: "failed" }),
    );

    act(() => result.current.retry());

    expect(result.current.outcome).toBeUndefined();
    await waitFor(() => expect(result.current.outcome).toBe(READ));
  });

  it("cancels a reading that is left", () => {
    const load = vi.fn<(signal: AbortSignal) => Promise<DailySolvesOutcome>>(
      () => new Promise(() => {}),
    );
    const { unmount } = renderHook(() => useDailySolves(load));

    unmount();

    expect(load.mock.calls[0][0].aborted).toBe(true);
  });
});
