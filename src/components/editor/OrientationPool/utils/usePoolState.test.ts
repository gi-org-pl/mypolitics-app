import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { usePoolState } from "./usePoolState";

const groups = [
  {
    id: "idea",
    label: "Idee",
    orientations: [
      { id: "a", name: "Wolny rynek" },
      { id: "b", name: "Zieleń" },
    ],
  },
  {
    id: "pole",
    label: "Bieguny",
    orientations: [{ id: "c", name: "Miasto pieszych" }],
  },
];

describe("usePoolState()", () => {
  describe("given groups", () => {
    it("counts every orientation", () => {
      expect(
        renderHook(() => usePoolState(groups, [])).result.current.total,
      ).toBe(3);
    });
  });

  describe("when a group is toggled", () => {
    it("collapses it, then opens it", () => {
      const { result } = renderHook(() => usePoolState(groups, ["pole"]));

      expect(result.current.isCollapsed("pole")).toBe(true);
      act(() => result.current.toggle("pole"));
      expect(result.current.isCollapsed("pole")).toBe(false);
      act(() => result.current.toggle("idea"));
      expect(result.current.isCollapsed("idea")).toBe(true);
    });
  });

  describe("while a search is typed", () => {
    it("shows the matches with every group open", () => {
      const { result } = renderHook(() => usePoolState(groups, ["pole"]));

      act(() => result.current.setSearch("miasto"));

      expect(result.current.shown.map(({ id }) => id)).toEqual(["pole"]);
      expect(result.current.isCollapsed("pole")).toBe(false);
    });
  });
});
