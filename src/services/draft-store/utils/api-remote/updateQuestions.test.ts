import { describe, expect, it } from "vitest";

import type { SurveyPayload } from "@/types/survey-publish";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { updateQuestions } from "./updateQuestions";

type Question = SurveyPayload["questions"][number];

const question = (
  draftId: string,
  text: string,
  categoryId?: string,
): Question => ({
  draftId,
  request: {
    text: { pl: text },
    answerType: "ONE_OF_MANY",
    possibleAnswers: [],
    ...(categoryId ? { categoryId } : {}),
  },
});

const setup = () => {
  const requests: { route: string; body: unknown }[] = [];
  const http = createAccountHttp(async (config) => {
    requests.push({
      route: `${config.method?.toUpperCase()} ${config.url}`,
      body: config.data ? JSON.parse(config.data as string) : undefined,
    });

    return createApiReply(200, {})(config);
  });
  let counter = 0;
  const createId = () => `new-${(counter += 1)}`;

  return { http, requests, createId };
};

const BASE = "/v1/survey/s1/questions";

describe("updateQuestions()", () => {
  describe("given questions that did not change", () => {
    it("writes nothing and keeps the ids", async () => {
      const { http, requests, createId } = setup();
      const sent = [question("q1", "A"), question("q2", "B")];

      const ids = await updateQuestions(http, {
        surveyId: "s1",
        sent,
        next: sent,
        questionIds: { q1: "a1", q2: "a2" },
        ids: {},
        createId,
      });

      expect(requests).toEqual([]);
      expect(ids).toEqual({ q1: "a1", q2: "a2" });
    });
  });

  describe("given an edited, a new and a removed question", () => {
    it("writes again from the first change on, in the draft's order", async () => {
      const { http, requests, createId } = setup();

      const ids = await updateQuestions(http, {
        surveyId: "s1",
        sent: [question("q1", "A"), question("q2", "B"), question("q3", "C")],
        next: [
          question("q1", "A"),
          question("q2", "B edited"),
          question("q4", "D"),
        ],
        questionIds: { q1: "a1", q2: "a2", q3: "a3" },
        ids: {},
        createId,
      });

      expect(requests.map(({ route }) => route)).toEqual([
        `DELETE ${BASE}/a3`,
        `PUT ${BASE}/a2`,
        `POST ${BASE}`,
      ]);
      expect(requests[1].body).toMatchObject({
        id: "new-1",
        text: { pl: "B edited" },
      });
      expect(requests[2].body).toMatchObject({
        id: "new-2",
        text: { pl: "D" },
      });
      expect(ids).toEqual({ q1: "a1", q2: "new-1", q4: "new-2" });
    });
  });

  describe("given a change in the first question", () => {
    it("writes every question again with a new id", async () => {
      const { http, requests, createId } = setup();

      const ids = await updateQuestions(http, {
        surveyId: "s1",
        sent: [question("q1", "A"), question("q2", "B")],
        next: [question("q1", "A edited"), question("q2", "B")],
        questionIds: { q1: "a1", q2: "a2" },
        ids: {},
        createId,
      });

      expect(requests.map(({ route }) => route)).toEqual([
        `PUT ${BASE}/a1`,
        `PUT ${BASE}/a2`,
      ]);
      expect(ids).toEqual({ q1: "new-1", q2: "new-2" });
    });
  });

  describe("given a question that references a draft id", () => {
    it("sends the API id of what it references", async () => {
      const { http, requests, createId } = setup();

      await updateQuestions(http, {
        surveyId: "s1",
        sent: [],
        next: [question("q1", "A", "draft-category")],
        questionIds: {},
        ids: { "draft-category": "api-category" },
        createId,
      });

      expect(requests[0].body).toMatchObject({ categoryId: "api-category" });
    });
  });

  describe("given a removed question the copy never had", () => {
    it("does not delete anything for it", async () => {
      const { http, requests, createId } = setup();

      const ids = await updateQuestions(http, {
        surveyId: "s1",
        sent: [question("q1", "A")],
        next: [],
        questionIds: {},
        ids: {},
        createId,
      });

      expect(requests).toEqual([]);
      expect(ids).toEqual({});
    });
  });

  describe("given a question that moved later in the list", () => {
    it("does not delete it, only writes it again", async () => {
      const { http, requests, createId } = setup();

      await updateQuestions(http, {
        surveyId: "s1",
        sent: [question("q1", "A"), question("q2", "B")],
        next: [question("q2", "B"), question("q1", "A")],
        questionIds: { q1: "a1", q2: "a2" },
        ids: {},
        createId,
      });

      expect(requests.map(({ route }) => route)).toEqual([
        `PUT ${BASE}/a2`,
        `PUT ${BASE}/a1`,
      ]);
    });
  });
});
