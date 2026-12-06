import { AxiosError } from "axios";
import { describe, expect, it } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { toAdminFailure } from "./toAdminFailure";

const failureOf = async (adapter: Parameters<typeof answering>[0]) =>
  answering(adapter)
    .get("/v1/survey/all")
    .then(() => {
      throw new Error("The request did not fail");
    })
    .catch(toAdminFailure);

describe("toAdminFailure()", () => {
  describe("given an answer of the API", () => {
    it.each([
      [401, {}, { kind: "signed-out" }],
      [403, { message: "Insufficient permissions." }, { kind: "forbidden" }],
      [
        403,
        { context: { reason: "google_sign_in_required" } },
        { kind: "google-required" },
      ],
      [404, {}, { kind: "not-found" }],
      [
        409,
        { message: "At least one admin account must remain." },
        {
          kind: "conflict",
          message: "At least one admin account must remain.",
        },
      ],
      [
        400,
        { violations: { reason: ["reason should not be empty"] } },
        { kind: "invalid", fields: ["reason"] },
      ],
      [422, {}, { kind: "invalid", fields: [] }],
      [500, {}, { kind: "failed" }],
    ])("reads %i %j as %j", async (status, body, expected) => {
      await expect(failureOf(createApiReply(status, body))).resolves.toEqual(
        expected,
      );
    });
  });

  describe("given no answer", () => {
    it("is a failure", async () => {
      await expect(
        failureOf(createApiError(AxiosError.ERR_NETWORK)),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given something that is not a request error", () => {
    it("is a failure", () => {
      expect(toAdminFailure(new Error("x"))).toEqual({ kind: "failed" });
    });
  });
});
