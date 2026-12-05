import { describe, expect, it } from "vitest";

import { readCopy } from "./readCopy";

const copies = [
  { key: "name", lang: "pl", value: "Rowerzysta" },
  { key: "name", lang: "en", value: "Cyclist" },
  { key: "description", lang: "pl", value: "Jeździ rowerem" },
];

describe("readCopy()", () => {
  describe("given a text in the language asked for", () => {
    it("returns it", () => {
      expect(readCopy(copies, "name", "en", "pl")).toBe("Cyclist");
    });
  });

  describe("given a text missing in that language", () => {
    it("falls back to the default language", () => {
      expect(readCopy(copies, "description", "en", "pl")).toBe(
        "Jeździ rowerem",
      );
    });
  });

  describe("given a key with no text at all", () => {
    it("returns nothing", () => {
      expect(readCopy(copies, "slogan", "pl", "pl")).toBeUndefined();
    });
  });
});
