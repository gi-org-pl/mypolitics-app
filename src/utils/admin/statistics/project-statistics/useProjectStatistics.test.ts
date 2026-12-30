import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { ProjectStatisticsOutcome } from "@/types/admin-statistics";

import { createProjectStatistics } from "../statistics.fixtures";
import { useProjectStatistics } from "./useProjectStatistics";

interface Props {
  quiz?: { projectId?: string };
}

type Load = (
  projectId: string,
  signal: AbortSignal,
) => Promise<ProjectStatisticsOutcome>;

const READY: ProjectStatisticsOutcome = {
  kind: "ready",
  statistics: createProjectStatistics(1240),
};

const setup = (load: Load, initialProps: Props) =>
  renderHook(({ quiz }: Props) => useProjectStatistics(quiz, load), {
    initialProps,
  });

describe("useProjectStatistics()", () => {
  it("reads nothing until a quiz is given, then its project", async () => {
    const load = vi.fn<Load>().mockResolvedValue(READY);
    const { result, rerender } = setup(load, {});

    expect(result.current.state).toEqual({ kind: "loading" });
    expect(load).not.toHaveBeenCalled();

    rerender({ quiz: { projectId: "p1" } });

    await waitFor(() => expect(result.current.state).toBe(READY));
    expect(load.mock.calls[0][0]).toBe("p1");
  });

  it("loads again on a retry", async () => {
    const load = vi
      .fn<Load>()
      .mockResolvedValueOnce({ kind: "failed" })
      .mockResolvedValueOnce(READY);
    const { result } = setup(load, { quiz: { projectId: "p1" } });

    await waitFor(() =>
      expect(result.current.state).toEqual({ kind: "failed" }),
    );

    act(() => result.current.retry());

    expect(result.current.state).toEqual({ kind: "loading" });
    await waitFor(() => expect(result.current.state).toBe(READY));
  });

  it("cancels a reading that is left", () => {
    const load = vi.fn<Load>(() => new Promise(() => {}));
    const { unmount } = setup(load, { quiz: { projectId: "p1" } });

    unmount();

    expect(load.mock.calls[0][1].aborted).toBe(true);
  });

  it("fails for a quiz the API gave no project of", () => {
    const load = vi.fn<Load>();
    const { result } = setup(load, { quiz: {} });

    expect(result.current.state).toEqual({ kind: "failed" });
    expect(load).not.toHaveBeenCalled();
  });
});
