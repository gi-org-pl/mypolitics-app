import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CopyOutcome } from "@/types/common";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";

import { useComparisonLink } from "./useComparisonLink";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

const LINK = "https://mypolitics.pl/results/a?compare=a.b";

const stubClipboard = (writeText: (text: string) => Promise<void>) =>
  vi.stubGlobal("navigator", { clipboard: { writeText } });

describe("useComparisonLink()", () => {
  afterEach(() => {
    vi.mocked(sendPosthogEvent).mockClear();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  describe("given no link", () => {
    it("offers nothing to save", () => {
      const { result } = renderHook(() => useComparisonLink());

      expect(result.current).toEqual({ outcome: undefined, save: undefined });
    });
  });

  describe("when the link is saved", () => {
    it("puts it on the clipboard, and says it was copied", async () => {
      const writeText = vi.fn(async () => undefined);

      stubClipboard(writeText);

      const { result } = renderHook(() => useComparisonLink(LINK));

      expect(result.current.outcome).toBeUndefined();

      await act(async () => result.current.save?.());

      expect(writeText).toHaveBeenCalledWith(LINK);
      expect(result.current.outcome).toBe(CopyOutcome.Copied);
      expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith(
        "result_shared",
        { channel: "link" },
      );
    });

    it("says it failed when the browser refuses", async () => {
      stubClipboard(async () => {
        throw new Error("refused");
      });

      const { result } = renderHook(() => useComparisonLink(LINK));

      await act(async () => result.current.save?.());

      expect(result.current.outcome).toBe(CopyOutcome.Failed);
      expect(sendPosthogEvent).not.toHaveBeenCalled();
    });
  });

  describe("when a while passes after the link was copied", () => {
    it("stops saying so after 2.5 s, and the link can be saved again", async () => {
      vi.useFakeTimers();
      stubClipboard(async () => undefined);

      const { result } = renderHook(() => useComparisonLink(LINK));

      await act(async () => result.current.save?.());
      await act(() => vi.advanceTimersByTimeAsync(2400));

      expect(result.current.outcome).toBe(CopyOutcome.Copied);

      await act(() => vi.advanceTimersByTimeAsync(100));

      expect(result.current.outcome).toBeUndefined();
      expect(result.current.save).toBeDefined();
    });

    it("keeps saying a copy failed", async () => {
      vi.useFakeTimers();
      stubClipboard(async () => {
        throw new Error("refused");
      });

      const { result } = renderHook(() => useComparisonLink(LINK));

      await act(async () => result.current.save?.());
      await act(() => vi.advanceTimersByTimeAsync(10_000));

      expect(result.current.outcome).toBe(CopyOutcome.Failed);
    });
  });

  describe("when the link changes after it was copied", () => {
    it("says nothing of the new one until it is saved", async () => {
      stubClipboard(async () => undefined);

      const { result, rerender } = renderHook(
        ({ link }) => useComparisonLink(link),
        { initialProps: { link: LINK } },
      );

      await act(async () => result.current.save?.());
      rerender({ link: `${LINK}.c` });

      expect(result.current.outcome).toBeUndefined();
    });
  });
});
