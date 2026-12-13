import { describe, expect, it } from "vitest";

import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";

import {
  createTestDraft,
  ORIENTATION_A,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { toListedOrientation } from "./toListedOrientation";

describe("toListedOrientation()", () => {
  describe("given an orientation of the draft", () => {
    it("takes its name, picture and colour", () => {
      const [orientation] = createTestDraft().orientations;

      expect(
        toListedOrientation(
          {
            ...orientation,
            config: [
              ...orientation.config,
              { key: "image", value: "https://example.com/a.png" },
            ],
          },
          "pl",
        ),
      ).toEqual({
        id: ORIENTATION_A,
        name: "Miasto pieszych",
        imageUrl: "https://example.com/a.png",
        color: "#4E8EAC",
      });
    });
  });

  describe("given an orientation drawn as a figure", () => {
    it("takes its avatar, which the pill draws in place of the image", () => {
      const [orientation] = createTestDraft().orientations;

      expect(
        toListedOrientation(
          {
            ...orientation,
            config: [
              ...orientation.config,
              { key: "avatar.style", value: "01" },
              { key: "avatar.symbol", value: "fa-bicycle" },
            ],
          },
          "pl",
        ).avatar,
      ).toMatchObject({
        kind: "drawing",
        config: { style: "01", symbol: "fa-bicycle" },
      });
    });
  });

  describe("given an orientation with no look of its own", () => {
    it("takes the icon that fits its name, on its colour", () => {
      const [orientation] = createTestDraft().orientations;

      expect(toListedOrientation(orientation, "pl").imageUrl).toBe(
        toOrientationIconUrl(getNameIcon("Miasto pieszych"), "#4E8EAC"),
      );
    });
  });
});
