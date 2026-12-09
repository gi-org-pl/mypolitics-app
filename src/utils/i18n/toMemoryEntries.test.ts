import { describe, expect, it } from "vitest";

import { toMemoryEntries } from "./toMemoryEntries";

const MESSAGES = {
  a: { translation: "Start" },
  b: { translation: "" },
  c: { translation: "Old", obsolete: true },
  d: {},
};

describe("toMemoryEntries()", () => {
  describe("given the current messages", () => {
    it("lists the translated ones still in the code", () => {
      expect(toMemoryEntries(MESSAGES, "en/app.po", "current")).toEqual([
        { id: "a", translation: "Start", origin: "en/app.po" },
      ]);
    });
  });

  describe("given the obsolete messages", () => {
    it("lists the translated ones that left the code", () => {
      expect(toMemoryEntries(MESSAGES, "en/app.po", "obsolete")).toEqual([
        { id: "c", translation: "Old", origin: "en/app.po" },
      ]);
    });
  });
});
