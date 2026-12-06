import { describe, expect, it } from "vitest";

import { readHashToken } from "./readHashToken";

describe("readHashToken", () => {
  describe("given a hash with a token", () => {
    it("gives the token", () => {
      expect(readHashToken("#token=abc-DEF_123")).toBe("abc-DEF_123");
    });
  });

  describe("given a hash without a token, or an empty one", () => {
    it("gives nothing", () => {
      expect(readHashToken("")).toBeUndefined();
      expect(readHashToken("#error=x")).toBeUndefined();
      expect(readHashToken("#token=")).toBeUndefined();
    });
  });
});
