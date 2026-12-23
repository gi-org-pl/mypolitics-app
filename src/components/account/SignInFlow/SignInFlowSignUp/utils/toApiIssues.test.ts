import { describe, expect, it } from "vitest";

import { toApiIssues } from "./toApiIssues";

const VALUES = { name: "Ala", password: "a-long-password" };

describe("toApiIssues", () => {
  describe("given the fields the API refused", () => {
    it("marks each of them", () => {
      expect(
        toApiIssues(["name", "email", "password", "isAtLeast16"], VALUES),
      ).toEqual({
        name: "name-missing",
        email: "email-malformed",
        password: "password-too-short",
        age: true,
      });
    });
  });

  describe("given a name and a password longer than the API takes", () => {
    it("says they are too long", () => {
      expect(
        toApiIssues(["name", "password"], {
          name: "a".repeat(65),
          password: "p".repeat(129),
        }),
      ).toMatchObject({ name: "name-too-long", password: "password-too-long" });
    });
  });

  describe("given a refused password of emoji", () => {
    it("counts them as the API does", () => {
      expect(
        toApiIssues(["password"], {
          name: "Ala",
          password: "\u{1F600}".repeat(70),
        }),
      ).toEqual({ password: "password-too-short" });
    });
  });

  describe("given only fields the form does not have", () => {
    it("marks nothing", () => {
      expect(toApiIssues(["captchaToken", "language"], VALUES)).toBeUndefined();
    });
  });
});
