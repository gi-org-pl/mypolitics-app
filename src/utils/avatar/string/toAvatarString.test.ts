import { describe, expect, it } from "vitest";

import { AVATAR_REGISTRY } from "@/constants/avatar/avatarRegistry";
import { toAvatarSymbolIcon } from "@/utils/orientation-icon/toAvatarSymbolIcon";

import {
  EVERY_SLOT,
  AVATAR_STRING_EXAMPLES as EXAMPLES,
  SOCIALIST,
} from "./avatarString.fixtures";
import { toAvatarString } from "./toAvatarString";

const SYMBOLS = AVATAR_REGISTRY[3].keys[1].values ?? [];

// A string of the specification as the app writes it since #874: its old
// symbol as the number of the icon of the app's set that stands in for it.
const asWritten = (text: string) =>
  text.replace(/(^1;3;1:|;3:)(\d+)/, (_match, key, number) => {
    const icon = toAvatarSymbolIcon(SYMBOLS[Number(number) - 1]) ?? "";

    return `${key}${SYMBOLS.indexOf(icon) + 1}`;
  });

describe("toAvatarString()", () => {
  describe("given the examples of the specification", () => {
    it("writes each as the specification does, an old symbol as the number of its icon", () => {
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
      ).toBe(asWritten(EXAMPLES.rose));
      expect(toAvatarString({ kind: "drawing", config: SOCIALIST })).toBe(
        asWritten(EXAMPLES.socialist),
      );
      expect(
        toAvatarString({
          kind: "drawing",
          config: { ...SOCIALIST, style: "04" },
        }),
      ).toBe(asWritten(EXAMPLES.silhouette));
      expect(toAvatarString({ kind: "drawing", config: EVERY_SLOT })).toBe(
        asWritten(EXAMPLES.everySlot),
      );
    });
  });

  describe("given an old symbol", () => {
    it("writes the number of the icon that stands in for it", () => {
      expect(asWritten(EXAMPLES.rose)).toBe("1;3;1:293");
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
