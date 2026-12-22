import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { makeSurveyPublic } from "./makeSurveyPublic";

const SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

describe("makeSurveyPublic()", () => {
  describe("when an admin makes the quiz public", () => {
    it("changes nothing but its visibility", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        createApiReply(200, { id: SURVEY_ID, isPublic: true }),
      );

      await expect(
        makeSurveyPublic(answering(adapter), SURVEY_ID),
      ).resolves.toEqual({ kind: "public" });

      const [config] = adapter.mock.calls[0];

      expect(config.method).toBe("patch");
      expect(config.url).toBe(`/v1/survey/${SURVEY_ID}`);
      expect(JSON.parse(config.data)).toEqual({ isPublic: true });
    });
  });

  describe("given an account that is not an admin's", () => {
    it("is forbidden", async () => {
      await expect(
        makeSurveyPublic(answering(createApiReply(403, {})), SURVEY_ID),
      ).resolves.toMatchObject({ kind: "forbidden" });
    });
  });
});
