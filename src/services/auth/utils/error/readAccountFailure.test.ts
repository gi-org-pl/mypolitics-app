import { AxiosError, AxiosHeaders, type AxiosResponse } from "axios";
import { describe, expect, it } from "vitest";

import { readAccountFailure } from "./readAccountFailure";

const config = { headers: new AxiosHeaders() };

const refusal = (
  status: number,
  data?: unknown,
  headers: Record<string, string> = {},
): AxiosError => {
  const response: AxiosResponse = {
    data,
    status,
    statusText: "",
    headers,
    config,
  };

  return new AxiosError("refused", "ERR_BAD_REQUEST", config, {}, response);
};

describe("readAccountFailure()", () => {
  describe("given a refusal with a reason", () => {
    it("reads the status, the reason and the message", () => {
      expect(
        readAccountFailure(
          refusal(403, {
            statusCode: 403,
            message: "Account is suspended.",
            context: { reason: "account_suspended" },
          }),
        ),
      ).toEqual({
        kind: "reply",
        status: 403,
        reason: "account_suspended",
        message: "Account is suspended.",
        invalidFields: [],
      });
    });
  });

  describe("given too many requests", () => {
    it("reads how many seconds to wait", () => {
      expect(
        readAccountFailure(refusal(429, {}, { "retry-after": " 120 " })),
      ).toMatchObject({ status: 429, retryAfterSeconds: 120 });
    });

    it("ignores a wait that is not a number of seconds", () => {
      expect(
        readAccountFailure(
          refusal(429, {}, { "retry-after": "Wed, 21 Oct 2026 07:28:00 GMT" }),
        ),
      ).toMatchObject({ retryAfterSeconds: undefined });
    });
  });

  describe("given outdated terms", () => {
    it("reads the current version", () => {
      expect(
        readAccountFailure(
          refusal(422, { context: { currentTermsVersion: "2026-12-01" } }),
        ),
      ).toMatchObject({ status: 422, currentTermsVersion: "2026-12-01" });
    });
  });

  describe("given a request that failed validation", () => {
    it("names the refused fields", () => {
      expect(
        readAccountFailure(
          refusal(400, {
            violations: { password: ["too short"], email: ["not an e-mail"] },
          }),
        ),
      ).toMatchObject({ invalidFields: ["password", "email"] });
    });
  });

  describe("given a refusal without a body", () => {
    it("reads the status alone", () => {
      expect(readAccountFailure(refusal(500))).toEqual({
        kind: "reply",
        status: 500,
        invalidFields: [],
      });
    });
  });

  describe("given a body that is not an object", () => {
    it("reads the status alone", () => {
      expect(readAccountFailure(refusal(502, "<html>"))).toEqual({
        kind: "reply",
        status: 502,
        invalidFields: [],
      });
    });
  });

  describe("given no reply", () => {
    it.each([
      ["a network failure", new AxiosError("down", AxiosError.ERR_NETWORK)],
      ["something that is not a request error", new Error("boom")],
    ])("reads %s as no reply", (_, error) => {
      expect(readAccountFailure(error)).toEqual({ kind: "no-reply" });
    });
  });
});
