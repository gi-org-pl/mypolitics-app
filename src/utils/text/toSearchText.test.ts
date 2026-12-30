import { describe, expect, it } from "vitest";

import { toSearchText } from "./toSearchText";

describe("toSearchText()", () => {
  describe("given a text with diacritics and capital letters", () => {
    it("is the plain letters in lower case", () => {
      expect(toSearchText("Łódź Społeczna")).toBe("lodz spoleczna");
    });
  });
});
