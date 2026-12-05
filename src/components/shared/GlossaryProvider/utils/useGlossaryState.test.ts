import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useGlossaryState } from "./useGlossaryState";

describe("useGlossaryState()", () => {
  describe("when the glossary is opened on an entry, then on the full list, then closed", () => {
    it("holds the entry, then none, then nothing open", () => {
      const { result } = renderHook(useGlossaryState);

      expect(result.current.state).toBeUndefined();
      act(() => result.current.open("axis"));
      expect(result.current.state).toEqual({ entryId: "axis" });
      act(() => result.current.open());
      expect(result.current.state).toEqual({ entryId: undefined });
      act(() => result.current.close());
      expect(result.current.state).toBeUndefined();
    });
  });

  describe("across renders", () => {
    it("keeps open and close the same functions", () => {
      const { result, rerender } = renderHook(useGlossaryState);
      const { open, close } = result.current;

      act(() => result.current.open("axis"));
      rerender();

      expect(result.current.open).toBe(open);
      expect(result.current.close).toBe(close);
    });
  });
});
