import { describe, expect, it } from "vitest";

import { isEmailRefused } from "./isEmailRefused";

describe("isEmailRefused()", () => {
  describe("given a validation that refused the address", () => {
    it("is refused", () => {
      expect(
        isEmailRefused({
          kind: "reply",
          status: 400,
          invalidFields: ["email"],
        }),
      ).toBe(true);
    });
  });

  describe("given any other failure", () => {
    it("is not", () => {
      expect(
        isEmailRefused({
          kind: "reply",
          status: 400,
          invalidFields: ["password"],
        }),
      ).toBe(false);
      expect(
        isEmailRefused({ kind: "reply", status: 500, invalidFields: [] }),
      ).toBe(false);
      expect(isEmailRefused({ kind: "no-reply" })).toBe(false);
    });
  });
});
