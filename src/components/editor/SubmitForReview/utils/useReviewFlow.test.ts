import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useReviewFlow } from "./useReviewFlow";

describe("useReviewFlow", () => {
  describe("when sending is confirmed", () => {
    it("sends, then closes the confirmation", async () => {
      let finish: (done: boolean) => void = () => undefined;
      const onRequestReview = vi.fn(
        () => new Promise<boolean>((resolve) => (finish = resolve)),
      );
      const onWithdraw = vi.fn(async () => true);
      const { result } = renderHook(() =>
        useReviewFlow(onRequestReview, onWithdraw),
      );

      act(() => result.current.open("send"));
      let confirming: Promise<void> = Promise.resolve();
      act(() => {
        confirming = result.current.confirm();
      });

      expect(result.current.isBusy).toBe(true);
      act(() => result.current.close());
      expect(result.current.modal).toBe("send");

      await act(async () => {
        finish(false);
        await confirming;
      });

      expect(onRequestReview).toHaveBeenCalledTimes(1);
      expect(onWithdraw).not.toHaveBeenCalled();
      expect([result.current.modal, result.current.isBusy]).toEqual([
        undefined,
        false,
      ]);
    });
  });

  describe("when the action throws", () => {
    it("is no longer busy and closes the confirmation", async () => {
      const { result } = renderHook(() =>
        useReviewFlow(
          vi.fn(() => Promise.reject(new Error("blocked"))),
          vi.fn(async () => true),
        ),
      );

      act(() => result.current.open("send"));
      await act(() => result.current.confirm());

      expect([result.current.modal, result.current.isBusy]).toEqual([
        undefined,
        false,
      ]);
    });
  });

  describe("when withdrawing is confirmed", () => {
    it("withdraws", async () => {
      const onWithdraw = vi.fn(async () => true);
      const { result } = renderHook(() =>
        useReviewFlow(
          vi.fn(async () => true),
          onWithdraw,
        ),
      );

      act(() => result.current.open("withdraw"));
      await act(() => result.current.confirm());

      expect(onWithdraw).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the confirmation is cancelled", () => {
    it("closes", () => {
      const { result } = renderHook(() =>
        useReviewFlow(
          vi.fn(async () => true),
          vi.fn(async () => true),
        ),
      );

      act(() => result.current.open("send"));
      act(() => result.current.close());

      expect(result.current.modal).toBeUndefined();
    });
  });
});
