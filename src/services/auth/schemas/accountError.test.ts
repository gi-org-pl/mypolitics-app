import { describe, expect, it } from "vitest";

import { accountErrorResponseSchema } from "./accountError";

describe("accountErrorResponseSchema", () => {
  describe("given a refusal with a reason", () => {
    it("reads the message and the reason", () => {
      expect(
        accountErrorResponseSchema.parse({
          statusCode: 403,
          error: "Forbidden",
          message: "E-mail address is not verified.",
          context: { reason: "email_not_verified" },
        }),
      ).toEqual({
        message: "E-mail address is not verified.",
        context: { reason: "email_not_verified" },
      });
    });
  });

  describe("given a refusal of a request that failed validation", () => {
    it("reads the violations by field", () => {
      expect(
        accountErrorResponseSchema.parse({
          statusCode: 400,
          message: "Request validation failed.",
          violations: { password: ["password must be longer"] },
        }).violations,
      ).toEqual({ password: ["password must be longer"] });
    });
  });

  describe("given fields of the wrong kind", () => {
    it("drops them instead of failing", () => {
      expect(
        accountErrorResponseSchema.parse({
          message: 7,
          context: "terms",
          violations: ["password"],
        }),
      ).toEqual({});
    });
  });
});
