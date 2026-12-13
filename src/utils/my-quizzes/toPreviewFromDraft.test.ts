import { describe, expect, it } from "vitest";

import { toOrientationColor } from "@/utils/orientation/toOrientationColor";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { toPreviewFromDraft } from "./toPreviewFromDraft";

describe("toPreviewFromDraft()", () => {
  describe("given a draft with two orientations, one with a colour", () => {
    it("draws both in the quiz's order, each with the icon that fits its name, and keeps the colour it has", () => {
      expect(toPreviewFromDraft(createTestDraft())).toEqual({
        colors: ["#4E8EAC"],
        orientations: [
          {
            imageUrl: toOrientationIconUrl(
              getNameIcon("Miasto pieszych"),
              "#4E8EAC",
            ),
            avatar: undefined,
            color: "#4E8EAC",
          },
          {
            imageUrl: toOrientationIconUrl(
              getNameIcon("Miasto kierowców"),
              toOrientationColor(undefined),
            ),
            avatar: undefined,
            color: undefined,
          },
        ],
        questionCount: 1,
      });
    });
  });

  describe("given orientations out of order, a picture and a hidden one", () => {
    it("orders them by position, reads the picture and leaves the hidden one out", () => {
      const draft = createTestDraft();
      const [first, second] = draft.orientations;

      draft.orientations = [
        {
          ...second,
          position: 0,
          config: [
            { key: "image", value: "https://example.org/b.png" },
            { key: "color", value: "#E54C3C" },
          ],
        },
        { ...first, position: 2, config: [{ key: "hidden", value: true }] },
        {
          ...first,
          id: "00000000-0000-4000-8000-0000000000a2",
          position: 1,
        },
      ];

      expect(toPreviewFromDraft(draft).orientations).toEqual([
        {
          imageUrl: "https://example.org/b.png",
          avatar: undefined,
          color: "#E54C3C",
        },
        {
          imageUrl: toOrientationIconUrl(
            getNameIcon("Miasto pieszych"),
            "#4E8EAC",
          ),
          avatar: undefined,
          color: "#4E8EAC",
        },
      ]);
    });
  });

  describe("given a picture of a store quizzes keep their images in", () => {
    it("reads it from the app's own image host", () => {
      const draft = createTestDraft();
      const [first] = draft.orientations;

      draft.orientations = [
        {
          ...first,
          config: [
            {
              key: "image",
              value:
                "https://mypolitics-cdn.s3-eu-central-1.amazonaws.com/frontend/b.png",
            },
          ],
        },
      ];

      expect(toPreviewFromDraft(draft).orientations).toEqual([
        {
          imageUrl: "https://files.mypolitics.pl/frontend/b.png",
          color: undefined,
        },
      ]);
    });
  });

  describe("given an orientation drawn with an icon of the app's set", () => {
    it("draws the icon on its colour, in place of its image", () => {
      const draft = createTestDraft();
      const [first] = draft.orientations;

      draft.orientations = [
        {
          ...first,
          config: [
            { key: "color", value: "#4E8EAC" },
            { key: "icon", value: "fa-dove" },
            { key: "image", value: "https://example.org/logo.png" },
          ],
        },
      ];

      expect(toPreviewFromDraft(draft).orientations).toEqual([
        {
          imageUrl: toOrientationIconUrl("fa-dove", "#4E8EAC"),
          color: "#4E8EAC",
        },
      ]);
    });
  });
});
