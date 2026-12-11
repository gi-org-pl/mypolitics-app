import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { setSurveySlugs } from "./setSurveySlugs";

const SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

describe("setSurveySlugs()", () => {
  describe("when a reviewer sets the slugs of a quiz", () => {
    it("puts the whole list with the cookie and gives the slugs the API keeps", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        createApiReply(200, { surveyId: SURVEY_ID, slugs: ["woda", "deszcz"] }),
      );

      await expect(
        setSurveySlugs(answering(adapter), SURVEY_ID, ["woda", "deszcz"]),
      ).resolves.toEqual({ kind: "saved", slugs: ["woda", "deszcz"] });

      const [config] = adapter.mock.calls[0];

      expect(config.method).toBe("put");
      expect(config.url).toBe(`/v1/survey/${SURVEY_ID}/slugs`);
      expect(config.withCredentials).toBe(true);
      expect(JSON.parse(config.data)).toEqual({ slugs: ["woda", "deszcz"] });
    });
  });

  describe("given an answer without the slugs", () => {
    it("keeps the slugs sent", async () => {
      await expect(
        setSurveySlugs(answering(createApiReply(200, "")), SURVEY_ID, ["woda"]),
      ).resolves.toEqual({ kind: "saved", slugs: ["woda"] });
    });
  });

  describe("given an answer the app cannot read", () => {
    it("fails", async () => {
      await expect(
        setSurveySlugs(
          answering(createApiReply(200, { slugs: "woda" })),
          SURVEY_ID,
          ["woda"],
        ),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given a slug another quiz has", () => {
    it("is taken, with the slugs the API named", async () => {
      await expect(
        setSurveySlugs(
          answering(
            createApiReply(409, {
              statusCode: 409,
              message: "Another survey already has these slugs.",
              context: { slugs: ["woda"] },
            }),
          ),
          SURVEY_ID,
          ["woda", "deszcz"],
        ),
      ).resolves.toEqual({ kind: "taken", slugs: ["woda"] });
    });
  });

  describe("given a reserved slug", () => {
    it("is reserved, with the slugs the API named", async () => {
      await expect(
        setSurveySlugs(
          answering(
            createApiReply(422, {
              statusCode: 422,
              message: "These slugs are survey IDs or other survey addresses.",
              context: { slugs: ["all"] },
            }),
          ),
          SURVEY_ID,
          ["all"],
        ),
      ).resolves.toEqual({ kind: "reserved", slugs: ["all"] });
    });
  });

  describe("given a validation refusal that names no slugs", () => {
    it("is an invalid request", async () => {
      await expect(
        setSurveySlugs(
          answering(
            createApiReply(400, {
              statusCode: 400,
              message: "Request validation failed.",
              violations: { slugs: ["each slug must contain only letters"] },
            }),
          ),
          SURVEY_ID,
          ["Zła"],
        ),
      ).resolves.toEqual({ kind: "invalid", fields: ["slugs"] });
    });
  });

  describe("given an account that is not a moderator", () => {
    it("is forbidden", async () => {
      await expect(
        setSurveySlugs(
          answering(createApiReply(403, { message: "Forbidden" })),
          SURVEY_ID,
          ["woda"],
        ),
      ).resolves.toEqual({ kind: "forbidden" });
    });
  });
});
