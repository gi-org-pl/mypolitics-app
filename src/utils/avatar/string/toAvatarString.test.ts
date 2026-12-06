import { describe, expect, it } from "vitest";

import {
  EVERY_SLOT,
  AVATAR_STRING_EXAMPLES as EXAMPLES,
  SOCIALIST,
} from "./avatarString.fixtures";
import { toAvatarString } from "./toAvatarString";

describe("toAvatarString()", () => {
  describe("given the examples of the specification", () => {
    it("writes each as the specification does", () => {
      expect(
        toAvatarString({ kind: "emoji", emoji: "\u{1f1f5}\u{1f1f1}" }),
      ).toBe(EXAMPLES.flag);
      expect(
        toAvatarString({
          kind: "emoji",
          emoji: "\u{1f469}\u{1f3fd}‍\u{1f33e}",
        }),
      ).toBe(EXAMPLES.farmer);
      expect(
        toAvatarString({
          kind: "drawing",
          config: { ...SOCIALIST, style: "05" },
        }),
      ).toBe(EXAMPLES.rose);
      expect(toAvatarString({ kind: "drawing", config: SOCIALIST })).toBe(
        EXAMPLES.socialist,
      );
      expect(
        toAvatarString({
          kind: "drawing",
          config: { ...SOCIALIST, style: "04" },
        }),
      ).toBe(EXAMPLES.silhouette);
      expect(toAvatarString({ kind: "drawing", config: EVERY_SLOT })).toBe(
        EXAMPLES.everySlot,
      );
    });
  });

  describe("given an empty emoji", () => {
    it("is nothing", () => {
      expect(toAvatarString({ kind: "emoji", emoji: "" })).toBeUndefined();
    });
  });

  describe("given an emoji too long for the field", () => {
    it("is nothing", () => {
      expect(
        toAvatarString({
          kind: "emoji",
          emoji: "\u{1f1f5}\u{1f1f1}".repeat(30),
        }),
      ).toBeUndefined();
    });
  });
});
