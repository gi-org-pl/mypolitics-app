import { describe, expect, it } from "vitest";

import { toNewAiId } from "./toNewAiId";

const IDS = new Map([["piesi", "new-1"]]);

describe("toNewAiId()", () => {
  describe("given an id that was collected", () => {
    it("answers its new id", () => {
      expect(toNewAiId("piesi", IDS, () => "fresh")).toBe("new-1");
    });
  });

  describe("given no id, or one that was not collected", () => {
    it.each([
      undefined,
      "inne",
      { a: 1 },
    ])("answers a fresh id for %s", (value) => {
      expect(toNewAiId(value, IDS, () => "fresh")).toBe("fresh");
    });
  });
});
