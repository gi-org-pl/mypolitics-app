import { describe, expect, it, vi } from "vitest";

import { mergeHandlers } from "./mergeHandlers";

describe("mergeHandlers()", () => {
  describe("given two sets with a handler of the same name", () => {
    it("calls both, in the order of the sets, with the event", () => {
      const calls: string[] = [];
      const first = { onFocus: (event: string) => calls.push(`1:${event}`) };
      const second = { onFocus: (event: string) => calls.push(`2:${event}`) };

      mergeHandlers(first, second).onFocus("focus");

      expect(calls).toEqual(["1:focus", "2:focus"]);
    });
  });

  describe("given a handler only one of the sets has", () => {
    it("keeps it", () => {
      const onBlur = vi.fn();
      const merged = mergeHandlers<Record<string, (() => void) | undefined>>(
        { onBlur },
        { onFocus: vi.fn() },
      );

      merged.onBlur?.();

      expect(onBlur).toHaveBeenCalledTimes(1);
      expect(Object.keys(merged).sort()).toEqual(["onBlur", "onFocus"]);
    });
  });
});
