import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";

import { INITIAL_COMPARISON_STATE } from "../../ResultsComparison.constants";
import {
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";
import { endComparison } from "./endComparison";
import { toOpenChoice } from "./toOpenChoice";

describe("toOpenChoice()", () => {
  it("gives up a read under way, keeping the mode and the field", () => {
    const fetching = {
      status: ComparisonStatus.Fetching,
      mode: ComparisonMode.Friend,
      friendId: "abc",
      requestedId: "abc",
    } as ComparisonState;

    expect(toOpenChoice(fetching)).toEqual({
      status: ComparisonStatus.Choosing,
      mode: ComparisonMode.Friend,
      friendId: "abc",
    });
  });

  it("leaves an open choice as it is, and ends anything else as ending does", () => {
    expect(toOpenChoice(INITIAL_COMPARISON_STATE)).toEqual(
      endComparison(INITIAL_COMPARISON_STATE),
    );
  });

  it("gives up the read of the friends kept in this browser", () => {
    const restoring = {
      status: ComparisonStatus.Restoring,
      mode: ComparisonMode.Friend,
      friendId: "",
      stored: { mode: ComparisonMode.Friend, people: [], isLettered: false },
    } as ComparisonState;

    expect(toOpenChoice(restoring)).toEqual({
      status: ComparisonStatus.Choosing,
      mode: ComparisonMode.Friend,
      friendId: "",
    });
  });
});
