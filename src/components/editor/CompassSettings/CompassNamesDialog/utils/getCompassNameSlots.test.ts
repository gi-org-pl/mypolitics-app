import { describe, expect, it } from "vitest";

import { getCompassNameSlots } from "./getCompassNameSlots";

describe("getCompassNameSlots", () => {
  describe("given the results configuration of the compass", () => {
    it("lists every name without the label prefix", () => {
      const slots = getCompassNameSlots();

      expect(slots).toContain("centre");
      expect(slots).toContain("topLeftModerateShort");
      expect(slots).toContain("verticalEndExtreme");
      expect(slots).toHaveLength(25);
      expect(slots.some((slot) => slot.startsWith("label."))).toBe(false);
      expect(slots).not.toContain("description");
    });
  });
});
