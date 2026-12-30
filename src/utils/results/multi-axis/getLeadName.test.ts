import { describe, expect, it } from "vitest";
import type { AxisPair } from "@/components/results/MultiAxisChart/MultiAxisChart.types";
import type { AxisScale } from "@/types/axis";
import { createAxisPair } from "@/utils/vitest/createAxisPair";
import { getLeadName } from "./getLeadName";

describe("getLeadName()", () => {
  describe("given a lead", () => {
    it("returns the name of the leading orientation", () => {
      expect(
        getLeadName(createAxisPair("a", "Pacyfizm", "Militaryzm", 69, 31)),
      ).toBe("Pacyfizm");
      expect(
        getLeadName(createAxisPair("a", "Pacyfizm", "Militaryzm", 31, 69)),
      ).toBe("Militaryzm");
    });

    it("returns the name on one line", () => {
      expect(
        getLeadName(createAxisPair("a", " Pacy\nfizm ", "Militaryzm", 69, 31)),
      ).toBe("Pacy fizm");
    });

    it("lets the other side lead when one value is absent", () => {
      expect(
        getLeadName(
          createAxisPair("a", "Pacyfizm", "Militaryzm", undefined, 31),
        ),
      ).toBe("Militaryzm");
    });
  });

  describe("given a tie", () => {
    it("returns an empty name", () => {
      expect(
        getLeadName(createAxisPair("a", "Pacyfizm", "Militaryzm", 50, 50)),
      ).toBe("");
      expect(getLeadName(createAxisPair("a", "Pacyfizm", "Militaryzm"))).toBe(
        "",
      );
    });

    it("decides the tie on the numbers the bar shows", () => {
      const isTied = (start: number, end: number, scale?: AxisScale) =>
        getLeadName(
          createAxisPair("a", "Pacyfizm", "Militaryzm", start, end),
          scale,
        ) === "";

      expect(isTied(50.4, 49.6)).toBe(true);
      expect(isTied(51, 50)).toBe(true);
      expect(isTied(51, 50, "separate")).toBe(false);
      expect(isTied(10.4, 9.6)).toBe(false);
      expect(isTied(10.4, 9.6, "separate")).toBe(true);
    });
  });

  describe("given an axis with a missing entry", () => {
    it("does not throw", () => {
      expect(getLeadName({ id: "a" } as unknown as AxisPair)).toBe("");
      expect(
        getLeadName({
          id: "a",
          start: { value: 60 },
          end: { value: 40 },
        } as unknown as AxisPair),
      ).toBe("");
    });
  });
});
