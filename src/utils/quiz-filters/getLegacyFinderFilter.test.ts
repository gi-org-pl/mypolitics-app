import { describe, expect, it } from "vitest";

import { getLegacyFinderFilter } from "./getLegacyFinderFilter";

describe("getLegacyFinderFilter", () => {
  it.each([
    ["history.ideology.short", { name: "topic", value: "history" }],
    ["any.ideology.short", { name: "result", value: "ideology" }],
    ["any.any.short", { name: "length", value: "short" }],
    ["world", { name: "topic", value: "world" }],
  ])(
    "GIVEN the finder's answers %s THEN the first that asks for something is the filter",
    (finder, expected) => {
      expect(getLegacyFinderFilter(finder)).toEqual(expected);
    },
  );

  it.each(["", "any.any.any", "cooking", "short.history.ideology"])(
    "GIVEN answers that ask for nothing or are not known (%s) THEN there is no filter",
    (finder) => {
      expect(getLegacyFinderFilter(finder)).toBeUndefined();
    },
  );
});
