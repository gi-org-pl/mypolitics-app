import { describe, expect, it } from "vitest";

import { isAccountPath } from "./isAccountPath";

describe("isAccountPath", () => {
  describe("given the editor or an account page", () => {
    it("needs an account", () => {
      expect(isAccountPath("/editor")).toBe(true);
      expect(isAccountPath("/editor/new")).toBe(true);
      expect(isAccountPath("/account")).toBe(true);
    });
  });

  describe("given a page anyone uses", () => {
    it("does not", () => {
      expect(isAccountPath("/")).toBe(false);
      expect(isAccountPath("/quizzes/mypolitics")).toBe(false);
      expect(isAccountPath("/results/abc")).toBe(false);
      expect(isAccountPath("/editorial")).toBe(false);
    });
  });

  describe("given the page of the confirmation link", () => {
    it("does not, as the link works signed out too", () => {
      expect(isAccountPath("/account/verify")).toBe(false);
    });
  });
});
