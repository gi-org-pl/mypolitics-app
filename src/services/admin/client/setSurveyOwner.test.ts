import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { setSurveyOwner } from "./setSurveyOwner";

const SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";
const ACCOUNT_ID = "8d0c5a1e-4b7f-4f43-9d0e-2a6c1b3e5f70";

describe("setSurveyOwner()", () => {
  describe("when an admin leaves the quiz without an owner", () => {
    it("puts no account (null) and the reason", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        createApiReply(200, { surveyId: SURVEY_ID, ownerAccountId: null }),
      );

      await expect(
        setSurveyOwner(answering(adapter), SURVEY_ID, null, "Quiz redakcji."),
      ).resolves.toEqual({ kind: "assigned" });
      expect(JSON.parse(adapter.mock.calls[0][0].data)).toEqual({
        accountId: null,
        reason: "Quiz redakcji.",
      });
    });
  });

  describe("when an admin gives the quiz to an account", () => {
    it("puts the account and the reason with the cookie", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        createApiReply(200, {
          surveyId: SURVEY_ID,
          ownerAccountId: ACCOUNT_ID,
        }),
      );

      await expect(
        setSurveyOwner(
          answering(adapter),
          SURVEY_ID,
          ACCOUNT_ID,
          "Autor prosił.",
        ),
      ).resolves.toEqual({ kind: "assigned" });

      const [config] = adapter.mock.calls[0];

      expect(config.method).toBe("put");
      expect(config.url).toBe(`/v1/survey/${SURVEY_ID}/owner`);
      expect(JSON.parse(config.data)).toEqual({
        accountId: ACCOUNT_ID,
        reason: "Autor prosił.",
      });
    });
  });

  describe("given an account that cannot own a quiz", () => {
    it("is invalid", async () => {
      await expect(
        setSurveyOwner(
          answering(
            createApiReply(422, {
              message: "Account must be active and verified to own a survey.",
            }),
          ),
          SURVEY_ID,
          ACCOUNT_ID,
          "Autor prosił.",
        ),
      ).resolves.toMatchObject({ kind: "invalid" });
    });
  });
});
