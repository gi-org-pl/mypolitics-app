import { describe, expect, it } from "vitest";

import { ORIENTATION_COLOR_ORDER } from "@/constants/color";
import type { OrientationDraft } from "@/types/quiz-draft";

import { getNewOrientationColor } from "./getNewOrientationColor";

const withColor = (value?: string | number): OrientationDraft => ({
  id: String(value),
  kind: "idea",
  position: 0,
  linkedOrientationIds: [],
  config: value === undefined ? [] : [{ key: "color", value }],
  copies: [],
});

describe("getNewOrientationColor()", () => {
  describe("given a quiz with no orientation", () => {
    it("is the first colour of the middle row", () => {
      expect(getNewOrientationColor([])).toBe(14);
    });
  });

  describe("given colours already taken", () => {
    it("skips them, also when written as the palette's hex", () => {
      expect(
        getNewOrientationColor([
          withColor(14),
          withColor("#B26B4C"),
          withColor(),
        ]),
      ).toBe(16);
    });
  });

  describe("given every colour taken", () => {
    it("starts the order again", () => {
      const all = ORIENTATION_COLOR_ORDER.map((id) => withColor(id));

      expect(getNewOrientationColor(all)).toBe(ORIENTATION_COLOR_ORDER[0]);
    });
  });
});
