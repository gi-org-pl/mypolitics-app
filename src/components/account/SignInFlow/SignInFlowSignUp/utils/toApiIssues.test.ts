import { describe, expect, it } from "vitest";

import { toApiIssues } from "./toApiIssues";

describe("toApiIssues", () => {
  describe("given the fields the API refused", () => {
    it("marks each of them", () => {
      expect(toApiIssues(["name", "email", "password", "isAtLeast16"])).toEqual(
        {
          name: "name-missing",
          email: "email-malformed",
          password: "password-too-short",
          age: true,
        },
      );
    });
  });

  describe("given a field the form does not have", () => {
    it("marks nothing", () => {
      expect(toApiIssues(["language"])).toEqual({
        name: undefined,
        email: undefined,
        password: undefined,
        age: undefined,
      });
    });
  });
});
