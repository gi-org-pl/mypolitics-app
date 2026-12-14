import { describe, expect, it } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { readCopyState } from "./readCopyState";
import { toCopyFingerprint } from "./toCopyFingerprint";

const survey = { id: "s1", status: "BACK_FOR_FIXES", title: "Quiz" };
const sections = [{ id: "r1", type: "header" }];

const read = (routes: Parameters<typeof routeRequests>[0]) =>
  readCopyState(createAccountHttp(routeRequests(routes)), "s1");

describe("readCopyState()", () => {
  describe("given a copy the API answers", () => {
    it("gives its status in the editor's words and the fingerprint of its content", async () => {
      await expect(
        read({
          "GET /v1/survey/s1": createApiReply(200, survey),
          "GET /v1/survey/s1/result-sections": createApiReply(200, sections),
        }),
      ).resolves.toEqual({
        status: "back_for_fixes",
        fingerprint: toCopyFingerprint(survey, sections),
      });
    });
  });

  describe("given a copy that cannot be read", () => {
    it("rejects when the survey is gone", async () => {
      await expect(
        read({
          "GET /v1/survey/s1/result-sections": createApiReply(200, sections),
        }),
      ).rejects.toThrow();
    });

    it("rejects when the sections cannot be read", async () => {
      await expect(
        read({ "GET /v1/survey/s1": createApiReply(200, survey) }),
      ).rejects.toThrow();
    });

    it("rejects an answer without a known status", async () => {
      await expect(
        read({
          "GET /v1/survey/s1": createApiReply(200, { title: "Quiz" }),
          "GET /v1/survey/s1/result-sections": createApiReply(200, sections),
        }),
      ).rejects.toThrow();
    });
  });
});
