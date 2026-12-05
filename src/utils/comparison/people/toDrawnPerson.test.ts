import { describe, expect, it } from "vitest";

import { ComparisonMode, PersonKind } from "@/types/comparison";

import {
  FRIEND_NAME,
  friendComparison,
  moduleOrientations,
} from "../../../components/results/ResultsScreen/ResultsScreenContent/ResultsComparison/ResultsComparison.fixtures";
import { toDrawnPerson } from "./toDrawnPerson";

describe("toDrawnPerson()", () => {
  describe("given a friend", () => {
    it("draws them by the word they go by and their tint, without an image", () => {
      const { orientation } = friendComparison.other;

      expect(toDrawnPerson(friendComparison.other)).toEqual({
        id: orientation.id,
        kind: PersonKind.Friend,
        name: FRIEND_NAME,
        color: orientation.color,
      });
    });
  });

  describe("given an orientation", () => {
    it("draws it by its name, colour and image", () => {
      const [orientation] = moduleOrientations;

      expect(
        toDrawnPerson({ mode: ComparisonMode.Orientation, orientation }),
      ).toEqual({
        id: orientation.id,
        kind: PersonKind.Orientation,
        name: orientation.name,
        color: orientation.color,
        imageUrl: orientation.imageUrl,
      });
    });

    it("goes by an empty name when it has none", () => {
      const [orientation] = moduleOrientations;

      expect(
        toDrawnPerson({
          mode: ComparisonMode.Orientation,
          orientation: { ...orientation, name: undefined },
        }).name,
      ).toBe("");
    });
  });
});
