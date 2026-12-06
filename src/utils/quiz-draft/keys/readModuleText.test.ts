import { describe, expect, it } from "vitest";

import { readModuleText } from "./readModuleText";

const module = {
  values: [
    { key: "description", value: { pl: "Opis", en: "Description" } },
    { key: "marker", value: 50 },
  ],
};

describe("readModuleText()", () => {
  describe("given a text written in the language", () => {
    it("returns it", () => {
      expect(readModuleText(module, "description", "en")).toBe("Description");
    });
  });

  describe("given a text not written in the language", () => {
    it("returns an empty text", () => {
      expect(readModuleText(module, "description", "de")).toBe("");
    });
  });

  describe("given a key that holds no text, or no key at all", () => {
    it("returns an empty text", () => {
      expect(readModuleText(module, "marker", "pl")).toBe("");
      expect(readModuleText(module, "label.link", "pl")).toBe("");
    });
  });
});
