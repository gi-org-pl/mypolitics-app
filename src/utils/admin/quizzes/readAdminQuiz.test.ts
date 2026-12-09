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

// The list at /v1/survey/all and the quiz at /v1/survey/:id.
const answering = (list: AxiosAdapter, survey: AxiosAdapter) =>
  createAccountHttp((config) =>
    config.url === "/v1/survey/all" ? list(config) : survey(config),
  );

const listed = (status: string) =>
  createApiReply(200, [
    { id: SURVEY_ID, title: quiz.title, status },
    { id: "other", title: "Inny quiz", status: "DRAFT" },
  ]);

describe("readAdminQuiz()", () => {
  describe("given the quiz on the list and its content", () => {
    it("is ready with the status of the list", async () => {
      await expect(
        readAdminQuiz(
          answering(listed("READY_FOR_REVIEW"), createApiReply(200, quiz)),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toMatchObject({
        kind: "ready",
        status: "READY_FOR_REVIEW",
        details: { isPublic: false, survey: { id: SURVEY_ID } },
      });
    });
  });

  describe("given a quiz the list does not have", () => {
    it("is not found", async () => {
      await expect(
        readAdminQuiz(
          answering(createApiReply(200, []), createApiReply(200, quiz)),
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
          answering(listed("DRAFT"), createApiReply(404, {})),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toEqual({ kind: "not-found" });
    });
  });

  describe("given a list that could not be read", () => {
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
});
