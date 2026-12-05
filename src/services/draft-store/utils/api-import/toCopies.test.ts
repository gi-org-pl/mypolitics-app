import { describe, expect, it } from "vitest";

import { toCopies } from "./toCopies";

describe("toCopies()", () => {
  describe("given texts by language, some missing or empty", () => {
    it("returns a copy for each text", () => {
      expect(toCopies("name", { pl: "Idea", en: "", de: undefined })).toEqual([
        { key: "name", lang: "pl", value: "Idea" },
      ]);
    });
  });
});
