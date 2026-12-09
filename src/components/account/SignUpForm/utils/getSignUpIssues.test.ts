import { describe, expect, it } from "vitest";

import { getSignUpIssues } from "./getSignUpIssues";

const VALID = {
  name: "Ala",
  email: "ala.nowak@example.com",
  password: "a-long-password",
  isAgeDeclared: true,
  hasAcceptedTerms: true,
};

describe("getSignUpIssues", () => {
  describe("given every field right", () => {
    it("finds nothing", () => {
      expect(getSignUpIssues(VALID)).toBeNull();
    });
  });

  describe("given an empty form", () => {
    it("finds every field missing", () => {
      expect(
        getSignUpIssues({
          name: " ",
          email: "",
          password: "",
          isAgeDeclared: false,
          hasAcceptedTerms: false,
        }),
      ).toEqual({
        name: "name-missing",
        email: "email-missing",
        password: "password-missing",
        age: true,
        terms: true,
      });
    });
  });

  describe("given values past the API's limits", () => {
    it("names each of them", () => {
      expect(
        getSignUpIssues({
          ...VALID,
          name: "a".repeat(65),
          email: "ala@example",
          password: "short",
        }),
      ).toMatchObject({
        name: "name-too-long",
        email: "email-malformed",
        password: "password-too-short",
      });
    });
  });
});
