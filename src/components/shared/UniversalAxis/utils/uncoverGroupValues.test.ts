import { describe, expect, it } from "vitest";

import { getAxisLayout } from "@/utils/axis/getAxisLayout";
import { createOrientation } from "@/utils/vitest/createOrientation";

import { uncoverGroupValues } from "./uncoverGroupValues";

const layout = getAxisLayout({
  start: { orientation: createOrientation("left"), value: 40 },
});

describe("uncoverGroupValues()", () => {
  describe("given a marker of the group over the number of a side", () => {
    it("does not write that number", () => {
      const uncovered = uncoverGroupValues(layout, [layout.start?.width ?? 0]);

      expect(uncovered.start?.valuePlacement).toBe("hidden");
    });
  });

  describe("given markers away from the numbers", () => {
    it("leaves the layout as it was", () => {
      expect(uncoverGroupValues(layout, [95])).toEqual(layout);
    });
  });
});
