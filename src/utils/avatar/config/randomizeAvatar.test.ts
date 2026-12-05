import { describe, expect, it } from "vitest";

import { AVATAR_COLOR_SLOTS } from "@/constants/avatar/avatarColors";
import { AVATAR_PART_SLOTS } from "@/constants/avatar/avatarParts";

import { randomizeAvatar } from "./randomizeAvatar";

const base = {
  style: "01" as const,
  symbol: "leaf",
  preset: "f" as const,
  parts: {},
  colors: {},
};

describe("randomizeAvatar()", () => {
  describe("given any draw", () => {
    it("keeps the style, the preset and the symbol, and takes only allowed parts and colours", () => {
      for (const draw of [0, 0.5, 0.999]) {
        const config = randomizeAvatar(base, () => draw);

        expect(config).toMatchObject({
          style: "01",
          symbol: "leaf",
          preset: "f",
        });
        for (const [slot, part] of Object.entries(config.parts)) {
          expect(AVATAR_PART_SLOTS[slot].options).toContain(part);
          expect(AVATAR_PART_SLOTS[slot].presets).toContain("f");
        }
        for (const [slot, color] of Object.entries(config.colors)) {
          expect(Object.keys(AVATAR_COLOR_SLOTS[slot].swatches)).toContain(
            color,
          );
        }
      }
    });
  });

  describe("given the last draw", () => {
    it("may leave an optional part out", () => {
      expect(randomizeAvatar(base, () => 0.999).parts.glasses).toBeUndefined();
    });
  });

  describe("given no random source", () => {
    it("uses Math.random", () => {
      expect(randomizeAvatar(base).preset).toBe("f");
    });
  });
});
