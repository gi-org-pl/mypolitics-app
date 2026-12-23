import { describe, expect, it } from "vitest";

import { ComparisonMode, PersonKind } from "@/types/comparison";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { createSurveyResult } from "@/utils/vitest/survey/createSurveyResult";

import { toDrawnPerson } from "./toDrawnPerson";

const FRIEND_ID = "5218cde2-beac-4234-a0a7-c72f46e979a8";
const liberal = createOrientation("liberal", "Liberał", {
  color: "#e2b93b",
  imageUrl: "https://example.org/liberal.svg",
  avatar: { kind: "emoji", emoji: "🗽" },
});

describe("toDrawnPerson()", () => {
  describe("given a friend", () => {
    it("draws them by the word they go by and their tint, without an image or an avatar", () => {
      expect(
        toDrawnPerson({
          mode: ComparisonMode.Friend,
          orientation: createOrientation(FRIEND_ID, "Znajomy A", {
            type: "person",
            color: "#00d492",
            imageUrl: "https://example.org/person.svg",
            avatar: { kind: "emoji", emoji: "🙂" },
          }),
          result: createSurveyResult(),
        }),
      ).toEqual({
        id: FRIEND_ID,
        kind: PersonKind.Friend,
        name: "Znajomy A",
        color: "#00d492",
      });
    });
  });

  describe("given an orientation", () => {
    it("draws it by its name, colour, image and avatar", () => {
      expect(
        toDrawnPerson({
          mode: ComparisonMode.Orientation,
          orientation: liberal,
        }),
      ).toEqual({
        id: "liberal",
        kind: PersonKind.Orientation,
        name: "Liberał",
        color: "#e2b93b",
        imageUrl: "https://example.org/liberal.svg",
        avatar: { kind: "emoji", emoji: "🗽" },
      });
    });

    it("goes by an empty name when it has none", () => {
      expect(
        toDrawnPerson({
          mode: ComparisonMode.Orientation,
          orientation: { ...liberal, name: undefined },
        }).name,
      ).toBe("");
    });
  });
});
