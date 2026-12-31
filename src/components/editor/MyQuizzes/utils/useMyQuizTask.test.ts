import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";

import { useMyQuizTask } from "./useMyQuizTask";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

describe("useMyQuizTask()", () => {
  describe("while a task runs", () => {
    it("marks its quiz busy and lets no other task start", async () => {
      let finish: (isDone: boolean) => void = () => undefined;
      const task = vi.fn(
        () =>
          new Promise<boolean>((resolve) => {
            finish = resolve;
          }),
      );
      const other = vi.fn().mockResolvedValue(true);
      const { result } = renderHook(() => useMyQuizTask());

      let running: Promise<void> = Promise.resolve();
      act(() => {
        running = result.current.run("d1", "duplicate", task);
      });
      expect(result.current.busy).toEqual({ quizKey: "d1", kind: "duplicate" });

      await act(() => result.current.run("d2", "export", other));
      expect(other).not.toHaveBeenCalled();

      await act(async () => {
        finish(true);
        await running;
      });
      expect(result.current.busy).toBeUndefined();
      expect(result.current.failure).toBeUndefined();
    });
  });

  describe.each([
    ["answers false", () => Promise.resolve(false)],
    ["throws", () => Promise.reject(new Error("offline"))],
  ])("when a task %s", (_, task) => {
    it("leaves a failure on its quiz", async () => {
      const { result } = renderHook(() => useMyQuizTask());

      await act(() => result.current.run("a1", "send", task));

      expect(result.current.failure).toEqual({
        quizKey: "a1",
        kind: "send",
        retry: expect.any(Function),
      });
      expect(result.current.busy).toBeUndefined();
    });
  });

  describe("when a task is refused with a reason", () => {
    it("keeps the reason on the failure", async () => {
      const { result } = renderHook(() => useMyQuizTask());

      await act(() =>
        result.current.run("a1", "delete", () =>
          Promise.resolve("conflict" as const),
        ),
      );

      expect(result.current.failure).toEqual({
        quizKey: "a1",
        kind: "delete",
        reason: "conflict",
        retry: expect.any(Function),
      });
      expect(sendPosthogEvent).toHaveBeenLastCalledWith("editor_failed", {
        action: "delete",
        reason: "conflict",
      });
    });
  });

  describe("when a failed task is tried again", () => {
    it("runs it once more and clears the failure when it works", async () => {
      const task = vi
        .fn()
        .mockResolvedValueOnce(false)
        .mockResolvedValueOnce(true);
      const { result } = renderHook(() => useMyQuizTask());

      await act(() => result.current.run("a1", "withdraw", task));
      await act(async () => {
        result.current.failure?.retry();
      });

      expect(sendPosthogEvent).toHaveBeenLastCalledWith(
        "editor_quiz_withdrawn",
      );
      expect(task).toHaveBeenCalledTimes(2);
      expect(result.current.failure).toBeUndefined();
    });
  });

  describe("when the failure is dismissed", () => {
    it("is gone", async () => {
      const { result } = renderHook(() => useMyQuizTask());

      await act(() =>
        result.current.run("a1", "copy", () => Promise.resolve(false)),
      );
      act(() => result.current.dismiss());

      expect(result.current.failure).toBeUndefined();
    });
  });
});
