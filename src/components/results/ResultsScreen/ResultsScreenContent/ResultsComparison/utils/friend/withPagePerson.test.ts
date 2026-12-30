import { describe, expect, it } from "vitest";

import { createLinkedComparison } from "@/utils/comparison/link/createLinkedComparison";
import { renameComparedPerson } from "@/utils/comparison/people/renameComparedPerson";

import {
  FRIEND_ID,
  friendComparison,
  moduleTaker,
  otherTaker,
  SECOND_FRIEND_ID,
  TAKER_ID,
} from "../../ResultsComparison.fixtures";
import { withPagePerson } from "./withPagePerson";

const friends = renameComparedPerson(
  createLinkedComparison([
    { resultId: FRIEND_ID },
    { resultId: SECOND_FRIEND_ID },
  ]),
  SECOND_FRIEND_ID,
  "Ola",
);

describe("withPagePerson()", () => {
  describe("given the viewer's own result", () => {
    it("changes nothing", () => {
      expect(withPagePerson(friends, moduleTaker)).toBe(friends);
    });
  });

  describe("given the result of somebody else", () => {
    it("puts its person first, and keeps the order and the names of the friends", () => {
      expect(withPagePerson(friends, otherTaker)).toEqual({
        mode: friends.mode,
        people: [
          { resultId: TAKER_ID, slot: 0 },
          { resultId: FRIEND_ID, slot: 1 },
          { resultId: SECOND_FRIEND_ID, slot: 2, name: "Ola" },
        ],
        isLettered: true,
      });
    });

    it("tells two people apart by letters", () => {
      expect(
        friendComparison.stored &&
          withPagePerson(friendComparison.stored, otherTaker).isLettered,
      ).toBe(true);
    });

    it("changes nothing when they are in the comparison already", () => {
      const linked = createLinkedComparison([
        { resultId: TAKER_ID },
        { resultId: FRIEND_ID },
      ]);

      expect(withPagePerson(linked, otherTaker)).toBe(linked);
    });
  });
});
