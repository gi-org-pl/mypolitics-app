import { describe, expect, it } from "vitest";

import { PersonKind } from "@/types/comparison";
import { createLinkedComparison } from "@/utils/comparison/link/createLinkedComparison";
import { getPersonTint } from "@/utils/comparison/people/getPersonTint";
import { renameComparedPerson } from "@/utils/comparison/people/renameComparedPerson";

import {
  FRIEND_ID,
  nameFriend,
  TAKER_ID,
} from "../../ResultsComparison.fixtures";
import { toLinkedTaker } from "./toLinkedTaker";

const linked = createLinkedComparison([
  { resultId: TAKER_ID },
  { resultId: FRIEND_ID },
]);

describe("toLinkedTaker()", () => {
  describe("given a comparison that keeps the result of the page", () => {
    it("draws it as a friend, by the letter and tint of its slot", () => {
      expect(toLinkedTaker(linked, TAKER_ID, nameFriend)).toEqual({
        id: TAKER_ID,
        kind: PersonKind.Friend,
        name: "Znajomy A",
        color: getPersonTint({ slot: 0 }),
      });
    });

    it("finds it whatever the letter case of the identifier", () => {
      expect(
        toLinkedTaker(linked, TAKER_ID.toUpperCase(), nameFriend)?.name,
      ).toBe("Znajomy A");
    });

    it("uses the name given in this browser", () => {
      expect(
        toLinkedTaker(
          renameComparedPerson(linked, TAKER_ID, "Ola"),
          TAKER_ID,
          nameFriend,
        )?.name,
      ).toBe("Ola");
    });
  });

  describe("given a comparison of the viewer's own result", () => {
    it("returns nothing", () => {
      expect(
        toLinkedTaker(
          createLinkedComparison([{ resultId: FRIEND_ID }]),
          TAKER_ID,
          nameFriend,
        ),
      ).toBeUndefined();
    });
  });
});
