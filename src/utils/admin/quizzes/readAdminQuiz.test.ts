import type { AxiosAdapter } from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getResultSections } from "@/services/api/client/getResultSections";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { readAdminQuiz } from "./readAdminQuiz";

vi.mock("@/services/api/client/getResultSections");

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

// The review state at /v1/survey/:id/review and the quiz at
// /v1/survey/:id.
const answering = (review: AxiosAdapter, survey: AxiosAdapter) =>
  createAccountHttp((config) =>
    config.url === `/v1/survey/${SURVEY_ID}/review`
      ? review(config)
      : survey(config),
  );

const reviewed = (
  status: string,
  reviewNote: string | null = null,
  tags: string[] = [],
  ownerAccountId: string | null = null,
) =>
  createApiReply(200, {
    id: SURVEY_ID,
    title: quiz.title,
    type: "COMMUNITY",
    status,
    isPublic: false,
    tags,
    ownerAccountId,
    previousVersionId: null,
    reviewNote,
    createdAt: "2026-12-01T10:00:00.000Z",
  });

describe("readAdminQuiz()", () => {
  beforeEach(() => {
    vi.mocked(getResultSections).mockResolvedValue([]);
  });

  describe("given the review state of the quiz and its content", () => {
    it("is ready with the status, the type, the note and the tags of its review state", async () => {
      await expect(
        readAdminQuiz(
          answering(
            reviewed("READY_FOR_REVIEW", "Popraw pytanie 3.", ["history"]),
            createApiReply(200, quiz),
          ),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toMatchObject({
        kind: "ready",
        status: "READY_FOR_REVIEW",
        type: "COMMUNITY",
        reviewNote: "Popraw pytanie 3.",
        tags: ["history"],
        details: { isPublic: false, survey: { id: SURVEY_ID } },
      });
    });
  });

  describe("given a quiz with an owner, and one without", () => {
    it.each([
      ["acc-1", "acc-1"],
      [null, undefined],
    ])("reads the owner %s as %s", async (owner, expected) => {
      const state = await readAdminQuiz(
        answering(
          reviewed("PUBLISHED", null, [], owner),
          createApiReply(200, quiz),
        ),
        SURVEY_ID,
        "pl",
      );

      expect(state).toMatchObject({ kind: "ready" });
      expect(state.kind === "ready" ? state.ownerAccountId : "not read").toBe(
        expected,
      );
    });
  });

  describe("given a new version of a published quiz", () => {
    const reading = (slugs: string[]) =>
      readAdminQuiz(
        createAccountHttp((config) =>
          config.url === `/v1/survey/${SURVEY_ID}`
            ? createApiReply(200, { ...quiz, slugs })(config)
            : createApiReply(200, {
                id: SURVEY_ID,
                title: quiz.title,
                status: "READY_FOR_REVIEW",
                isPublic: true,
                previousVersionId: "quiz-before",
                slugs: config.url?.includes("quiz-before") ? ["woda"] : slugs,
                createdAt: "2026-12-01T10:00:00.000Z",
              })(config),
        ),
        SURVEY_ID,
        "pl",
      );

    it("takes over the address of that quiz when it has none", async () => {
      await expect(reading([])).resolves.toMatchObject({
        takenOverAddress: { slugs: ["woda"] },
      });
    });

    it("needs none when it has its own", async () => {
      await expect(reading(["deszczowka"])).resolves.toMatchObject({
        kind: "ready",
        takenOverAddress: undefined,
      });
    });
  });

  describe("given a quiz whose review state is not found", () => {
    it("is not found", async () => {
      await expect(
        readAdminQuiz(
          answering(createApiReply(404, {}), createApiReply(200, quiz)),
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
          answering(reviewed("DRAFT"), createApiReply(404, {})),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toEqual({ kind: "not-found" });
    });
  });

  describe("given a review state that could not be read", () => {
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
          answering(reviewed("DRAFT"), createApiReply(403, {})),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toStrictEqual({ kind: "failed", refusal: "forbidden" });
    });
  });

  describe("given a review state the account may not read", () => {
    it("fails with the refusal", async () => {
      await expect(
        readAdminQuiz(
          answering(createApiReply(403, {}), createApiReply(200, quiz)),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toStrictEqual({ kind: "failed", refusal: "forbidden" });
    });
  });
});
