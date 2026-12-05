import { describe, expect, it } from "vitest";

import { readText } from "./readText";

describe("readText()", () => {
  describe("given a text, an empty text, or none", () => {
    it("returns the text, else nothing", () => {
      const copies = [
        { key: "name", lang: "pl", value: "A" },
        { key: "slogan", lang: "pl", value: "" },
      ];

      expect([
        readText(copies, "name", "en", "pl"),
        readText(copies, "slogan", "pl", "pl"),
        readText(copies, "description", "pl", "pl"),
      ]).toEqual(["A", undefined, undefined]);
    });
  });
});
