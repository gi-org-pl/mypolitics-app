import { describe, expect, it } from "vitest";

import { readEditorKeys } from "./readEditorKeys";

describe("readEditorKeys()", () => {
  describe("given both lists", () => {
    const keys = readEditorKeys({
      config: [
        { key: "hidden", value: true },
        { key: "official", value: "true" },
        { key: "website", value: "https://example.com" },
        { key: "website", value: "https://second.example.com" },
        { value: "no key" },
      ],
      copies: [
        { key: "slogan", value: " Naprzód " },
        { key: "blank", value: "  " },
        { key: "number", value: 3 },
      ],
    });

    it("reads a setting by its key, the first pair of a key counting", () => {
      expect(keys.setting("website")).toBe("https://example.com");
      expect(keys.setting("missing")).toBeUndefined();
    });

    it("counts only true as a mark", () => {
      expect(keys.mark("hidden")).toBe(true);
      expect(keys.mark("official")).toBe(false);
    });

    it("reads a text trimmed, and no text for a blank or broken pair", () => {
      expect(keys.text("slogan")).toBe("Naprzód");
      expect(keys.text("blank")).toBeUndefined();
      expect(keys.text("number")).toBeUndefined();
    });
  });

  describe("given an item of an API without the lists", () => {
    it("reads nothing", () => {
      const keys = readEditorKeys({});

      expect(keys.text("slogan")).toBeUndefined();
      expect(keys.mark("hidden")).toBe(false);
    });
  });
});
