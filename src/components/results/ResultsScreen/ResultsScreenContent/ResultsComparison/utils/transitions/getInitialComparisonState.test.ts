import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";
import { addComparedPerson } from "@/utils/comparison/people/addComparedPerson";
import { createStoredComparison } from "@/utils/comparison/people/createStoredComparison";

import { INITIAL_COMPARISON_STATE } from "../../ResultsComparison.constants";
import { FRIEND_ID } from "../../ResultsComparison.fixtures";
import { ComparisonStatus } from "../../ResultsComparison.types";
import { getInitialComparisonState } from "./getInitialComparisonState";

const empty = createStoredComparison(ComparisonMode.Friend);
const kept = addComparedPerson(empty, FRIEND_ID, 5);

describe("getInitialComparisonState()", () => {
  describe("given friends kept in this browser", () => {
    it("reads them again", () => {
      expect(getInitialComparisonState(kept)).toEqual({
        status: ComparisonStatus.Restoring,
        mode: ComparisonMode.Friend,
        friendId: "",
        stored: kept,
      });
    });
  });

  describe("given nobody kept", () => {
    it.each([
      ["nothing", undefined],
      ["a comparison with nobody in it", empty],
      [
        "a comparison of another kind",
        { ...kept, mode: ComparisonMode.Orientation },
      ],
    ])("opens the mode selector: %s", (_, stored) => {
      expect(getInitialComparisonState(stored)).toBe(INITIAL_COMPARISON_STATE);
    });
  });
});
