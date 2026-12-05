import { describe, expect, it } from "vitest";

import { isHttpsAddress } from "./isHttpsAddress";

describe("isHttpsAddress()", () => {
  describe("given an https address", () => {
    it("is one", () => {
      expect(isHttpsAddress("https://example.org/a?b=1")).toBe(true);
    });
  });

  describe("given another protocol", () => {
    it("is not one", () => {
      expect(isHttpsAddress("http://example.org")).toBe(false);
      expect(isHttpsAddress("javascript:alert(1)")).toBe(false);
    });
  });

  describe("given text that is not an address", () => {
    it("is not one", () => {
      expect(isHttpsAddress("example.org")).toBe(false);
      expect(isHttpsAddress("")).toBe(false);
    });
  });
});
