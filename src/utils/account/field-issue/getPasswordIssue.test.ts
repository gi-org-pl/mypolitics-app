import { describe, expect, it } from "vitest";

import { getPasswordIssue } from "./getPasswordIssue";

describe("getPasswordIssue", () => {
  describe("given no password", () => {
    it("says it is missing, whatever the password is for", () => {
      expect(getPasswordIssue("", false)).toBe("password-missing");
      expect(getPasswordIssue("", true)).toBe("password-missing");
    });
  });

  describe("given the current password", () => {
    it("takes any length", () => {
      expect(getPasswordIssue("short", false)).toBeUndefined();
    });
  });

  describe("given a new password", () => {
    it("refuses fewer than 12 characters", () => {
      expect(getPasswordIssue("a".repeat(11), true)).toBe("password-too-short");
    });

    it("takes 12 to 128 characters", () => {
      expect(getPasswordIssue("a".repeat(12), true)).toBeUndefined();
      expect(getPasswordIssue("a".repeat(128), true)).toBeUndefined();
    });

    it("refuses more than 128 characters", () => {
      expect(getPasswordIssue("a".repeat(129), true)).toBe("password-too-long");
    });

    it("counts an emoji as one character, as the API does", () => {
      expect(getPasswordIssue("\u{1F600}".repeat(6), true)).toBe(
        "password-too-short",
      );
      expect(getPasswordIssue("\u{1F600}".repeat(65), true)).toBeUndefined();
    });
  });
});
