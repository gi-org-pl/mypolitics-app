import { describe, expect, it } from "vitest";

import { PersonKind } from "@/types/comparison";

import {
  choosingFriend,
  FRIEND_ID,
  groupComparison,
  orientationComparison,
  SECOND_FRIEND_ID,
} from "../../ResultsComparison.fixtures";
import { toDrawnOthers } from "./toDrawnOthers";

describe("toDrawnOthers()", () => {
  describe("given a comparison with friends", () => {
    it("draws every friend, by name and tint, in the order they were added", () => {
      expect(
        toDrawnOthers(groupComparison).map(({ id, kind, name }) => [
          id,
          kind,
          name,
        ]),
      ).toEqual([
        [FRIEND_ID, PersonKind.Friend, "Znajomy A"],
        [SECOND_FRIEND_ID, PersonKind.Friend, "Znajomy B"],
      ]);
    });
  });

  describe("given an orientation", () => {
    it("draws the orientation", () => {
      expect(toDrawnOthers(orientationComparison)).toEqual([
        expect.objectContaining({ kind: PersonKind.Orientation }),
      ]);
    });
  });

  describe("given no running comparison", () => {
    it("draws nobody", () => {
      expect(toDrawnOthers(choosingFriend)).toEqual([]);
    });
  });
});
