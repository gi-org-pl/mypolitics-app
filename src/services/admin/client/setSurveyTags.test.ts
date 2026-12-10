import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { setSurveyTags } from "./setSurveyTags";

const SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

describe("setSurveyTags()", () => {
  describe("when a reviewer sets the tags of a quiz", () => {
    it("puts the whole list with the cookie and gives the tags the API keeps", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        createApiReply(200, {
          surveyId: SURVEY_ID,
          tags: ["history", "culture"],
        }),
      );

      await expect(
        setSurveyTags(answering(adapter), SURVEY_ID, ["history", "culture"]),
      ).resolves.toEqual({ kind: "saved", tags: ["history", "culture"] });

      const [config] = adapter.mock.calls[0];

      expect(config.method).toBe("put");
      expect(config.url).toBe(`/v1/survey/${SURVEY_ID}/tags`);
      expect(JSON.parse(config.data)).toEqual({
        tags: ["history", "culture"],
      });
    });
  });

  describe("given an answer without the tags", () => {
    it("keeps the tags sent", async () => {
      await expect(
        setSurveyTags(answering(createApiReply(200, "")), SURVEY_ID, []),
      ).resolves.toEqual({ kind: "saved", tags: [] });
    });
  });

  describe("given an answer the app cannot read", () => {
    it("fails", async () => {
      await expect(
        setSurveyTags(
          answering(createApiReply(200, { tags: "history" })),
          SURVEY_ID,
          ["history"],
        ),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given an account that is not a moderator", () => {
    it("is forbidden", async () => {
      await expect(
        setSurveyTags(
          answering(createApiReply(403, { message: "Forbidden" })),
          SURVEY_ID,
          ["history"],
        ),
      ).resolves.toEqual({ kind: "forbidden" });
    });
  });
});
