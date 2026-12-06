import { describe, expect, it } from "vitest";

import { readAvatarConfig } from "./readAvatarConfig";
import { readAvatarKeys } from "./readAvatarKeys";

describe("readAvatarKeys()", () => {
  describe("given an emoji key", () => {
    it("is the emoji avatar, whatever the other avatar keys", () => {
      expect(
        readAvatarKeys(
          [
            { key: "avatar.style", value: "01" },
            { key: "avatar.emoji", value: "\u{1f6b2}" },
          ],
          "eu",
        ),
      ).toEqual({ kind: "emoji", emoji: "\u{1f6b2}" });
    });
  });

  describe("given avatar keys without an emoji", () => {
    it("is the drawing they describe", () => {
      const keys = [
        { key: "avatar.style", value: "04" },
        { key: "avatar.emoji", value: "" },
      ];

      expect(readAvatarKeys(keys, "eu")).toEqual({
        kind: "drawing",
        config: readAvatarConfig(keys, "eu"),
      });
    });
  });

  describe("given no avatar key", () => {
    it("is no avatar", () => {
      expect(readAvatarKeys([{ key: "color", value: "#945BA4" }], "eu")).toBe(
        undefined,
      );
    });
  });
});
