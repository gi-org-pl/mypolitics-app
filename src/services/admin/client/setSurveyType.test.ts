import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { setSurveyType } from "./setSurveyType";

const SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

describe("setSurveyType()", () => {
  describe("when an admin makes a draft official", () => {
    it("patches the type alone", async () => {
      const adapter = vi.fn<AxiosAdapter>(createApiReply(200, {}));

      await expect(
        setSurveyType(createAccountHttp(adapter), SURVEY_ID, "OFFICIAL"),
      ).resolves.toEqual({ kind: "saved" });

      const [config] = adapter.mock.calls[0];

      expect(config.method).toBe("patch");
      expect(config.url).toBe(`/v1/survey/${SURVEY_ID}`);
      expect(JSON.parse(config.data)).toEqual({ type: "OFFICIAL" });
    });
  });

  describe("given a quiz that cannot be edited now", () => {
    it("is a conflict", async () => {
      await expect(
        setSurveyType(
          createAccountHttp(createApiReply(409, { message: "Not editable." })),
          SURVEY_ID,
          "COMMUNITY",
        ),
      ).resolves.toMatchObject({ kind: "conflict" });
    });
  });
});
