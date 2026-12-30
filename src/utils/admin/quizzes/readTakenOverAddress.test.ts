import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { readTakenOverAddress } from "./readTakenOverAddress";

// The review state of a fictional published quiz.
const published = (slugs: string[]) =>
  createApiReply(200, {
    id: "quiz-1",
    title: "Jak oszczędzać wodę w mieście?",
    status: "NEWER_VERSION_PUBLISHED",
    isPublic: true,
    tags: [],
    slugs,
    createdAt: "2026-12-01T10:00:00.000Z",
  });

describe("readTakenOverAddress()", () => {
  describe("given no previous version", () => {
    it("takes nothing over, without asking the API", async () => {
      const reply = vi.fn(published(["woda"]));

      await expect(
        readTakenOverAddress(createAccountHttp(reply), undefined),
      ).resolves.toBeUndefined();
      expect(reply).not.toHaveBeenCalled();
    });
  });

  describe("given a previous version", () => {
    it.each([
      [["woda", "deszczowka"], { slugs: ["woda", "deszczowka"] }],
      [[], undefined],
    ])("with the slugs %j answers %j", async (slugs, expected) => {
      const reply = vi.fn(published(slugs));

      await expect(
        readTakenOverAddress(createAccountHttp(reply), "quiz-1"),
      ).resolves.toEqual(expected);
      expect(reply.mock.calls[0][0].url).toBe("/v1/survey/quiz-1/review");
    });
  });

  describe("given a previous version that could not be read", () => {
    it("does not stand in the way of publishing", async () => {
      await expect(
        readTakenOverAddress(
          createAccountHttp(createApiReply(500, {})),
          "quiz-1",
        ),
      ).resolves.toEqual({ slugs: [] });
    });
  });
});
