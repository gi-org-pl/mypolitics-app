import { describe, expect, it } from "vitest";

import { DEFAULT_API_URL } from "@/constants/api";

import { toApiBaseUrl } from "./toApiBaseUrl";

describe("toApiBaseUrl()", () => {
  describe("given an address", () => {
    it("returns it without the spaces around it", () => {
      expect(toApiBaseUrl("  https://api.mypolitics.test/api ")).toBe(
        "https://api.mypolitics.test/api",
      );
    });
  });

  describe("given nothing or only spaces", () => {
    it.each([undefined, "", "   "])("returns the default for %j", (value) => {
      expect(toApiBaseUrl(value)).toBe(DEFAULT_API_URL);
    });
  });
});
