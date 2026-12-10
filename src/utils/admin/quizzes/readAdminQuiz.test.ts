import type { AxiosAdapter } from "axios";
import { describe, expect, it } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { readAdminQuiz } from "./readAdminQuiz";

const SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

// A fictional quiz in review.
const quiz = {
  id: SURVEY_ID,
  title: "Jak oszczędzać wodę w mieście?",
  isPublic: false,
  questions: [
    {
      id: "q1",
      text: "Miasto powinno zbierać deszczówkę.",
      possibleAnswers: [{ id: "a1", text: "Tak", weight: 2 }],
    },
  ],
};

// The review queue at /v1/survey/review-queue and the quiz at
// /v1/survey/:id.
const answering = (queue: AxiosAdapter, survey: AxiosAdapter) =>
  createAccountHttp((config) =>
    config.url === "/v1/survey/review-queue" ? queue(config) : survey(config),
  );

const queued = (
  status: string,
  reviewNote: string | null = null,
  tags: string[] = [],
) =>
  createApiReply(200, {
    data: [
      {
        id: SURVEY_ID,
        title: quiz.title,
        type: "COMMUNITY",
        status,
        isPublic: false,
        tags,
        ownerAccountId: null,
        previousVersionId: null,
        reviewNote,
        createdAt: "2026-12-01T10:00:00.000Z",
      },
    ],
    meta: { page: 1, pageSize: 100, totalCount: 1, totalPages: 1 },
  });

const EMPTY_QUEUE = createApiReply(200, {
  data: [],
  meta: { page: 1, pageSize: 100, totalCount: 0, totalPages: 0 },
});

describe("readAdminQuiz()", () => {
  describe("given the quiz in the queue and its content", () => {
    it("is ready with the status, the note and the tags of the queue", async () => {
      await expect(
        readAdminQuiz(
          answering(
            queued("READY_FOR_REVIEW", "Popraw pytanie 3.", ["history"]),
            createApiReply(200, quiz),
          ),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toMatchObject({
        kind: "ready",
        status: "READY_FOR_REVIEW",
        reviewNote: "Popraw pytanie 3.",
        tags: ["history"],
        details: { isPublic: false, survey: { id: SURVEY_ID } },
      });
    });
  });

  describe("given a quiz the queue does not have", () => {
    it("is not found", async () => {
      await expect(
        readAdminQuiz(
          answering(EMPTY_QUEUE, createApiReply(200, quiz)),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toEqual({ kind: "not-found" });
    });
  });

  describe("given no such quiz", () => {
    it("is not found", async () => {
      await expect(
        readAdminQuiz(
          answering(queued("DRAFT"), createApiReply(404, {})),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toEqual({ kind: "not-found" });
    });
  });

  describe("given a queue that could not be read", () => {
    it("fails", async () => {
      await expect(
        readAdminQuiz(
          answering(createApiReply(500, {}), createApiReply(200, quiz)),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given a session that ended meanwhile", () => {
    it("fails with the refusal", async () => {
      await expect(
        readAdminQuiz(
          answering(createApiReply(401, {}), createApiReply(200, quiz)),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toStrictEqual({ kind: "failed", refusal: "signed-out" });
    });
  });

  describe("given a quiz that could not be read", () => {
    it("fails with the refusal of the quiz", async () => {
      await expect(
        readAdminQuiz(
          answering(queued("DRAFT"), createApiReply(403, {})),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toStrictEqual({ kind: "failed", refusal: "forbidden" });
    });
  });
});
