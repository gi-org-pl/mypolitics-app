import { describe, expect, it } from "vitest";

import { AVATAR_REGISTRY } from "@/constants/avatar/avatarRegistry";
import type { AvatarConfig, AvatarStyle, AvatarValue } from "@/types/avatar";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { readAvatarConfig } from "@/utils/avatar/config/readAvatarConfig";
import { toAvatarConfigPairs } from "@/utils/avatar/config/toAvatarConfigPairs";
import { drawAvatarStyle01 } from "@/utils/avatar/drawing/drawAvatarStyle01";
import { drawAvatarStyle04 } from "@/utils/avatar/drawing/drawAvatarStyle04";
import { drawAvatarStyle05 } from "@/utils/avatar/drawing/drawAvatarStyle05";

import {
  EVERY_SLOT,
  AVATAR_STRING_EXAMPLES as EXAMPLES,
  SOCIALIST,
} from "./avatarString.fixtures";
import { readAvatarString } from "./readAvatarString";
import { toAvatarString } from "./toAvatarString";

const DRAW = {
  "01": drawAvatarStyle01,
  "04": drawAvatarStyle04,
  "05": drawAvatarStyle05,
};
const STYLES: readonly AvatarStyle[] = ["01", "04", "05"];
const normalised = (config: AvatarConfig) =>
  readAvatarConfig(toAvatarConfigPairs(config), config.symbol);
const configOf = (avatar: AvatarValue | undefined) =>
  avatar?.kind === "drawing" ? avatar.config : undefined;

describe("readAvatarString()", () => {
  describe("given the examples of the specification", () => {
    it("reads the emoji", () => {
      expect(readAvatarString(EXAMPLES.flag, "eu")).toEqual({
        kind: "emoji",
        emoji: "\u{1f1f5}\u{1f1f1}",
      });
      expect(readAvatarString(EXAMPLES.farmer, "eu")).toEqual({
        kind: "emoji",
        emoji: "\u{1f469}\u{1f3fd}‍\u{1f33e}",
      });
    });

    it("reads the symbol and the people into the avatars they name", () => {
      expect(configOf(readAvatarString(EXAMPLES.rose, "eu"))).toMatchObject({
        style: "05",
        symbol: "mp-rose",
      });
      expect(configOf(readAvatarString(EXAMPLES.socialist, "eu"))).toEqual(
        normalised(SOCIALIST),
      );
      expect(configOf(readAvatarString(EXAMPLES.everySlot, "eu"))).toEqual(
        normalised(EVERY_SLOT),
      );
    });

    it("reads the silhouette with only the parts it draws", () => {
      const config = configOf(readAvatarString(EXAMPLES.silhouette, "eu"));

      expect(config).toMatchObject({ style: "04", symbol: "mp-rose" });
      expect(config?.parts).toMatchObject({
        face: "square",
        hair: "sidePart",
        facialHair: "beard",
      });
      expect(drawAvatarStyle04(config as AvatarConfig, "#945BA4")).toBe(
        drawAvatarStyle04({ ...SOCIALIST, style: "04" }, "#945BA4"),
      );
    });

    it("is not an avatar for a kind it does not know", () => {
      expect(readAvatarString(EXAMPLES.futureKind, "eu")).toBeUndefined();
    });
  });

  describe("given every identity of the avatar system in every style", () => {
    it("draws the same after writing and reading, and writes the same string", () => {
      for (const { config, disc } of AVATAR_IDENTITIES) {
        for (const style of STYLES) {
          const avatar = { ...config, style };
          const text = toAvatarString({ kind: "drawing", config: avatar });
          const read = configOf(readAvatarString(text ?? "", "eu"));

          expect(read).toBeDefined();
          expect(DRAW[style](read as AvatarConfig, disc)).toBe(
            DRAW[style](avatar, disc),
          );
          expect(
            toAvatarString({ kind: "drawing", config: read as AvatarConfig }),
          ).toBe(text);
        }
      }
    });
  });

  describe("given the longest person the registry allows", () => {
    it("is under 256 characters and reads", () => {
      const pairs = Object.entries(AVATAR_REGISTRY[2].keys).map(
        ([id, { values = [] }]) => `${id}:${values.length}`,
      );
      const text = ["1", "2", ...pairs].join(";");

      expect(text.length).toBeLessThan(256);
      expect(configOf(readAvatarString(text, "eu"))).toMatchObject({
        style: "04",
        preset: "f",
        symbol: "mp-treble-clef",
      });
    });
  });

  describe("given unknown keys and values", () => {
    it("ignores the keys and takes the default for the values", () => {
      const config = configOf(
        readAvatarString("1;2;3:999;4:9;6:0;99:1;15:5", "bicycle"),
      );

      expect(config).toMatchObject({
        style: "01",
        preset: "m",
        symbol: "fa-bicycle",
      });
      expect(config?.parts).toMatchObject({ face: "oval", hair: "crop" });
      expect(config?.colors.hair).toBe("brown");
    });

    it("reads 0 as none for a part that may be left out", () => {
      expect(
        configOf(readAvatarString("1;2;3:1;9:0", "eu"))?.parts,
      ).not.toHaveProperty("facialHair");
    });

    it("takes a symbol it does not know from the fallback", () => {
      expect(configOf(readAvatarString("1;3;1:999", "bicycle"))).toMatchObject({
        style: "05",
        symbol: "fa-bicycle",
      });
    });

    it("reads an icon of the app's set, numbered after the old symbols", () => {
      expect(configOf(readAvatarString("1;3;1:65", "bicycle"))?.symbol).toBe(
        AVATAR_REGISTRY[3].keys[1].values?.[64],
      );
    });
  });

  describe("given a key twice", () => {
    it("counts the first", () => {
      expect(
        configOf(readAvatarString("1;2;3:1;4:2;4:3", "eu"))?.parts.face,
      ).toBe("square");
    });
  });

  describe("given something that is not an avatar string", () => {
    it.each([
      ["an empty string", ""],
      ["a string over 256 characters", `1;2;3:1${";4:1".repeat(70)}`],
      ["an unknown version", "2;3;1:1"],
      ["no kind", "1"],
      ["a kind that is not a number", "1;x;1:1"],
      ["a pair that is not key:value", "1;2;3"],
      ["a trailing separator", "1;3;1:1;"],
      ["spaces", "1; 3;1:1"],
      ["an emoji kind without its emoji", "1;1"],
      ["an emoji that is not a valid sequence", "1;1;1:d83c"],
    ])("is not an avatar for %s", (_, text) => {
      expect(readAvatarString(text, "eu")).toBeUndefined();
    });
  });
});
