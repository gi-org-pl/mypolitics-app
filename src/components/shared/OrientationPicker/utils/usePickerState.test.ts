import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { usePickerState } from "./usePickerState";

const groups = [
  {
    id: "idea",
    label: "Idee",
    orientations: [{ id: "a", name: "Wolny rynek" }],
  },
];

describe("usePickerState()", () => {
  describe("when an orientation is toggled twice", () => {
    it("ticks it, then unticks it", () => {
      const { result } = renderHook(() => usePickerState(groups, []));

      act(() => result.current.toggle("a"));
      expect(result.current.ticked).toEqual(["a"]);

      act(() => result.current.toggle("a"));
      expect(result.current.ticked).toEqual([]);
    });
  });

  describe("when a search is typed", () => {
    it("narrows what is shown", () => {
      const { result } = renderHook(() => usePickerState(groups, []));

      act(() => result.current.setSearch("zzz"));

      expect(result.current.shown).toEqual([]);
    });
  });
});
