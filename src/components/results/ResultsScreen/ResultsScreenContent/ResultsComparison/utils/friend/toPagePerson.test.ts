import { describe, expect, it } from "vitest";

import { PersonKind } from "@/types/comparison";
import { getPersonTint } from "@/utils/comparison/people/getPersonTint";

import { nameFriend, TAKER_ID } from "../../ResultsComparison.fixtures";
import { toPagePerson } from "./toPagePerson";

describe("toPagePerson()", () => {
  describe("given the identifier of a result", () => {
    it("draws its person as a friend, by the default name with no letter", () => {
      expect(toPagePerson(TAKER_ID, nameFriend)).toEqual({
        id: TAKER_ID,
        kind: PersonKind.Friend,
        name: "Znajomy",
        color: getPersonTint({ slot: 0 }),
      });
    });
  });
});
