import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { toInsightBar } from "./toInsightBar";

const orientation = createOrientation("prounion", "Prounijność");
const [ania, bartek] = ["ania", "bartek"].map((id) =>
  createOrientation(id, id, { type: "person" }),
);

describe("toInsightBar()", () => {
  describe("given a pair", () => {
    it("gives the taker's value and the other side as the comparison", () => {
      expect(
        toInsightBar({ orientation, values: [76, 80], spread: 4 }, [ania]),
      ).toEqual({
        entry: { orientation, value: 76 },
        comparison: { orientation: ania, value: 80 },
      });
    });
  });

  describe("given a group", () => {
    it("gives everyone but the taker as the group", () => {
      expect(
        toInsightBar({ orientation, values: [15, 85, 40], spread: 70 }, [
          ania,
          bartek,
        ]),
      ).toEqual({
        entry: { orientation, value: 15 },
        group: [
          { orientation: ania, value: 85 },
          { orientation: bartek, value: 40 },
        ],
      });
    });
  });

  describe("given values without a person", () => {
    it("leaves them out", () => {
      expect(
        toInsightBar({ orientation, values: [50, 60], spread: 10 }, []),
      ).toEqual({ entry: { orientation, value: 50 } });
    });
  });
});
