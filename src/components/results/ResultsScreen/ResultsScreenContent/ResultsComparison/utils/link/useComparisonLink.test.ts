import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CopyOutcome } from "@/types/common";

import { useComparisonLink } from "./useComparisonLink";

const LINK = "https://mypolitics.pl/results/a?porownaj=a.b";

const stubClipboard = (writeText: (text: string) => Promise<void>) =>
  vi.stubGlobal("navigator", { clipboard: { writeText } });

describe("useComparisonLink()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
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
    });

    it("says it failed when the browser refuses", async () => {
      stubClipboard(async () => {
        throw new Error("refused");
      });

      const { result } = renderHook(() => useComparisonLink(LINK));

      await act(async () => result.current.save?.());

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
