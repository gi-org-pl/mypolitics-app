import { describe, expect, it } from "vitest";

import {
  choosingFriend,
  groupComparison,
  moduleTaker,
} from "../ResultsComparison.fixtures";
import { getShownKey } from "./getShownKey";
import { openPair } from "./pair/openPair";

describe("getShownKey()", () => {
  it("tells the mode selector, a comparison and each pair of it apart", () => {
    const keys = [
      getShownKey(choosingFriend),
      getShownKey(groupComparison),
      getShownKey(openPair(groupComparison, 0, 1, moduleTaker)),
      getShownKey(openPair(groupComparison, 1, 2, moduleTaker)),
    ];

    expect(new Set(keys).size).toBe(4);
  });

  it("tells a comparison asked for from outside the tab from the one before", () => {
    expect(getShownKey(groupComparison, 2)).not.toBe(
      getShownKey(groupComparison, 1),
    );
  });
});
