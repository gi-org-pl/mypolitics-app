import { describe, expect, it } from "vitest";
import { AVATAR_SYMBOL_ICONS } from "@/constants/orientation-icon/avatarSymbolIcons";
import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";
import {
  AVATAR_COLOR_SLOTS,
  CLOTHING_SWATCHES,
  HAIR_SWATCHES,
  SKIN_SWATCHES,
} from "./avatarColors";
import { AVATAR_PART_SLOTS } from "./avatarParts";
import { AVATAR_REGISTRY } from "./avatarRegistry";

const PERSON = AVATAR_REGISTRY[2].keys;
const fieldsOf = (kind: number) =>
  Object.entries(AVATAR_REGISTRY[kind].keys).map(
    ([id, { field }]) => `${id} ${field}`,
  );

describe("AVATAR_REGISTRY", () => {
  describe("given version 1 of the specification", () => {
    // These numbers are stored in quizzes: a change here changes what
    // strings already written mean. Only append.
    it("numbers the kinds and keys as the specification does", () => {
      expect(
        Object.entries(AVATAR_REGISTRY).map(
          ([id, { name }]) => `${id} ${name}`,
        ),
      ).toEqual(["1 emoji", "2 person", "3 symbol", "4 icon"]);
      expect(fieldsOf(1)).toEqual(["1 emoji"]);
      expect(fieldsOf(2)).toEqual([
        "1 style",
        "2 preset",
        "3 symbol",
        "4 part.face",
        "5 part.mouth",
        "6 part.hair",
        "7 part.hairFront",
        "8 part.hairBack",
        "9 part.facialHair",
        "10 part.glasses",
        "11 part.earrings",
        "12 part.top",
        "13 part.neck",
        "14 color.skin",
        "15 color.hair",
        "16 color.facialHair",
        "17 color.clothing",
        "18 color.clothingInner",
        "19 color.collar",
        "20 color.trim",
        "21 color.neck",
        "22 color.earrings",
      ]);
      expect(fieldsOf(3)).toEqual(["1 symbol"]);
      expect(fieldsOf(4)).toEqual(["1 icon"]);
    });

    it("numbers the values as the specification does", () => {
      expect(PERSON[1].values).toEqual(["01", "04"]);
      expect(PERSON[2].values).toEqual(["m", "f"]);
      expect(PERSON[3].values?.[0]).toBe("rose");
      expect(PERSON[3].values?.[8]).toBe("cross");
      expect(PERSON[3].values?.[59]).toBe("train");
      expect(PERSON[12].values?.[6]).toBe("suit");
      expect(PERSON[12].values?.[12]).toBe("overshirt");
      expect(PERSON[13].values?.[3]).toBe("bowtie");
      expect(PERSON[15].values?.[7]).toBe("grey");
      expect(PERSON[17].values?.[14]).toBe("dash");
      expect(PERSON[17].values?.[18]).toBe("athRed");
      expect(AVATAR_REGISTRY[3].keys[1].values).toBe(PERSON[3].values);
      expect(AVATAR_REGISTRY[4].keys[1].values).toBe(PERSON[3].values);
    });
  });

  describe("given the tables of the avatar system", () => {
    it("numbers the 64 symbols in the order of the library, then every icon of the app's set", () => {
      const values = PERSON[3].values ?? [];

      expect(values.slice(0, 64)).toEqual(Object.keys(AVATAR_SYMBOL_ICONS));
      expect([...values.slice(64)].sort()).toEqual(
        Object.keys(ORIENTATION_ICONS).sort(),
      );
    });

    it("numbers every option of every part, and nothing else", () => {
      for (const [slot, { options }] of Object.entries(AVATAR_PART_SLOTS)) {
        const key = Object.values(PERSON).find(
          ({ field }) => field === `part.${slot}`,
        );

        expect(key?.values).toEqual(options);
      }
    });

    it("numbers every swatch of every colour, and nothing else", () => {
      for (const [slot, { swatches }] of Object.entries(AVATAR_COLOR_SLOTS)) {
        const key = Object.values(PERSON).find(
          ({ field }) => field === `color.${slot}`,
        );

        expect(key?.values).toEqual(Object.keys(swatches));
      }
      expect(PERSON[14].values).toEqual(Object.keys(SKIN_SWATCHES));
      expect(PERSON[15].values).toEqual(Object.keys(HAIR_SWATCHES));
      expect(PERSON[17].values).toEqual(Object.keys(CLOTHING_SWATCHES));
    });
  });
});
