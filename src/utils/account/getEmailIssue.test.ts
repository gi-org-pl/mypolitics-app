import { describe, expect, it } from "vitest";

import { getEmailIssue } from "./getEmailIssue";

describe("getEmailIssue", () => {
  describe("given nothing but spaces", () => {
    it("says the address is missing", () => {
      expect(getEmailIssue("  ")).toBe("email-missing");
    });
  });

  describe("given text that is not an address", () => {
    it("says it is malformed", () => {
      expect(getEmailIssue("ala.nowak@example")).toBe("email-malformed");
    });
  });

  describe("given an address with spaces around it", () => {
    it("finds nothing wrong", () => {
      expect(getEmailIssue(" ala.nowak@example.com ")).toBeUndefined();
    });
  });
});
