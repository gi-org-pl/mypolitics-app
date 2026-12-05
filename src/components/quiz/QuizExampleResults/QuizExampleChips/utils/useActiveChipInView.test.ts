import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useActiveChipInView } from "./useActiveChipInView";

// A row of three 100 px chips, 12 px apart, in a 200 px view.
const createRow = () => {
  const row = document.createElement("div");

  Object.defineProperty(row, "clientWidth", { value: 200 });
  for (const left of [0, 112, 224]) {
    const chip = document.createElement("button");

    Object.defineProperty(chip, "offsetLeft", { value: left });
    Object.defineProperty(chip, "clientWidth", { value: 100 });
    row.append(chip);
  }

  return row;
};

describe("useActiveChipInView()", () => {
  describe("given an active chip", () => {
    it("scrolls the row so the chip stands in the middle of its view", () => {
      const row = createRow();

      renderHook(() => useActiveChipInView({ current: row }, 2));

      expect(row.scrollLeft).toBe(174);
    });
  });

  describe("when the active chip changes", () => {
    it("brings the new one into view", () => {
      const row = createRow();
      const { rerender } = renderHook(
        ({ index }) => useActiveChipInView({ current: row }, index),
        { initialProps: { index: 2 } },
      );

      rerender({ index: 0 });

      expect(row.scrollLeft).toBe(0);
    });
  });

  describe("given no row or no such chip", () => {
    it("does nothing", () => {
      const row = createRow();

      renderHook(() => useActiveChipInView({ current: null }, 0));
      renderHook(() => useActiveChipInView({ current: row }, 9));

      expect(row.scrollLeft).toBe(0);
    });
  });
});
