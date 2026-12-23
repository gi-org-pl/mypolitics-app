import { describe, expect, it } from "vitest";

import type { ResolvedModule } from "@/types/results";
import { createOrientation } from "@/utils/vitest/createOrientation";

import { getShortResultsIdentity } from "./getShortResultsIdentity";

const archetype = {
  type: "archetype",
  id: "archetype",
  position: 0,
  column: "end",
  lowMatch: "no_match",
  entries: [
    { orientation: createOrientation("rebel", "Buntownik"), value: 55 },
    { orientation: createOrientation("green", "Zielony"), value: 84 },
  ],
} satisfies ResolvedModule;

describe("getShortResultsIdentity()", () => {
  describe("given a header", () => {
    it("names who the header names, not the archetype", () => {
      const identity = getShortResultsIdentity({
        header: {
          orientation: createOrientation("left", "Lewica"),
          confidence: 71,
          lowMatch: "no_match",
        },
        modules: [archetype],
      });

      expect(identity?.result).toMatchObject({
        name: "Lewica",
        confidence: 71,
        band: "partial",
      });
    });

    it("names nobody when nothing matches", () => {
      expect(
        getShortResultsIdentity({
          header: { lowMatch: "no_match" },
          modules: [archetype],
        }),
      ).toEqual({ result: null });
    });
  });

  describe("given no header", () => {
    it("names the highest archetype", () => {
      expect(
        getShortResultsIdentity({ modules: [archetype] })?.result,
      ).toMatchObject({ name: "Zielony", confidence: 84, band: "match" });
    });

    it("names nobody of an archetype with no entries", () => {
      expect(
        getShortResultsIdentity({ modules: [{ ...archetype, entries: [] }] }),
      ).toEqual({ result: null });
    });
  });

  describe("given neither", () => {
    it("gives no identity", () => {
      expect(getShortResultsIdentity({ modules: [] })).toBeUndefined();
    });
  });
});
