import { describe, expect, it } from "vitest";

import { MAX_ANSWER_ORDER_ROUNDS } from "@/constants/draft-store";
import type {
  ApiAnswerRequest,
  ApiPossibleAnswerType,
  PublicationLink,
} from "@/types/survey-publish";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { restoreAnswerOrder } from "./restoreAnswerOrder";

type Returned = [text: string, type: ApiPossibleAnswerType];

const answer = (
  text: string,
  type: ApiPossibleAnswerType = "CUSTOM",
): ApiAnswerRequest => ({
  text: { pl: text, en: `${text} (en)` },
  type,
  weight: 1,
  orientationIds: ["draft-o"],
});

const linkOf = (
  questions: Record<string, ApiAnswerRequest[]>,
): PublicationLink => ({
  draftId: "d1",
  surveyId: "s1",
  status: "draft",
  isPublic: false,
  sent: {
    fields: {
      title: { pl: "Quiz" },
      description: { pl: "Quiz" },
      type: "COMMUNITY",
      isPublic: false,
      averageFinishTime: 1,
      supportedLanguages: ["pl", "en"],
      defaultLanguage: "pl",
    },
    categories: [],
    orientations: [],
    questions: Object.entries(questions).map(([draftId, possibleAnswers]) => ({
      draftId,
      request: {
        text: { pl: draftId },
        answerType: "ONE_OF_MANY",
        possibleAnswers,
      },
    })),
    axes: [],
    sections: [],
  },
  ids: { "draft-o": "api-o" },
  questionIds: Object.fromEntries(
    Object.keys(questions).map((draftId) => [draftId, `api-${draftId}`]),
  ),
  sectionIds: {},
  orphanedSurveyIds: [],
});

// The copy as the API returns it, by the ids of its questions.
const copyOf = (questions: Record<string, Returned[]>) => ({
  questions: Object.entries(questions).map(([id, answers]) => ({
    id,
    possibleAnswers: answers.map(([text, type]) => ({
      id: `id-${text}`,
      text,
      type,
    })),
  })),
});

const custom = (...texts: string[]): Returned[] =>
  texts.map((text) => [text, "CUSTOM"]);

// An API that answers each read with the next of these copies, and the last
// one from then on. A number is a refusal with that status.
const setup = (copies: unknown[], writeStatus = 200) => {
  const requests: { route: string; body: unknown }[] = [];
  let reads = 0;
  let ids = 0;
  const http = createAccountHttp(async (config) => {
    requests.push({
      route: `${config.method?.toUpperCase()} ${config.url}`,
      body: config.data ? JSON.parse(config.data as string) : undefined,
    });

    if (config.method !== "get") return createApiReply(writeStatus, {})(config);

    const copy = copies[Math.min(reads, copies.length - 1)];

    reads += 1;

    return typeof copy === "number"
      ? createApiReply(copy)(config)
      : createApiReply(200, copy)(config);
  });

  return {
    http,
    createId: () => `new-${(ids += 1)}`,
    requests,
    routes: () => requests.map(({ route }) => route),
  };
};

const READ = "GET /v1/survey/s1";

describe("restoreAnswerOrder()", () => {
  describe("given a copy the API returns as it was sent", () => {
    it("writes nothing and keeps the ids", async () => {
      const link = linkOf({ q1: [answer("A"), answer("B")] });
      const { http, createId, routes } = setup([
        copyOf({ "api-q1": custom("A", "B") }),
      ]);

      await expect(restoreAnswerOrder(http, link, createId)).resolves.toEqual(
        link,
      );
      expect(routes()).toEqual([READ]);
    });
  });

  describe("given one question with its answers in another order", () => {
    it("writes only that question over, with the ids of the API", async () => {
      const link = linkOf({
        q1: [answer("A"), answer("B")],
        q2: [answer("C"), answer("D"), answer("E")],
      });
      const { http, createId, requests } = setup([
        copyOf({
          "api-q1": custom("A", "B"),
          "api-q2": custom("E", "C", "D"),
        }),
        copyOf({ "api-q1": custom("A", "B"), "new-1": custom("C", "D", "E") }),
      ]);

      const restored = await restoreAnswerOrder(http, link, createId);

      expect(requests).toEqual([
        { route: READ, body: undefined },
        {
          route: "PUT /v1/survey/s1/questions/api-q2",
          body: {
            id: "new-1",
            text: { pl: "q2" },
            answerType: "ONE_OF_MANY",
            possibleAnswers: ["C", "D", "E"].map((text) => ({
              ...answer(text),
              orientationIds: ["api-o"],
            })),
          },
        },
        { route: READ, body: undefined },
      ]);
      expect(restored).toEqual({
        ...link,
        questionIds: { q1: "api-q1", q2: "new-1" },
      });
    });
  });

  describe("given a question written over that is still out of order", () => {
    it("writes it again under its new id", async () => {
      const link = linkOf({ q1: [answer("A"), answer("B")] });
      const { http, createId, routes } = setup([
        copyOf({ "api-q1": custom("B", "A") }),
        copyOf({ "new-1": custom("B", "A") }),
        copyOf({ "new-2": custom("A", "B") }),
      ]);

      const restored = await restoreAnswerOrder(http, link, createId);

      expect(routes()).toEqual([
        READ,
        "PUT /v1/survey/s1/questions/api-q1",
        READ,
        "PUT /v1/survey/s1/questions/new-1",
        READ,
      ]);
      expect(restored.questionIds).toEqual({ q1: "new-2" });
    });

    it("stops after a few rounds", async () => {
      const link = linkOf({ q1: [answer("A"), answer("B")] });
      const { http, createId, routes } = setup([
        copyOf({ "api-q1": custom("B", "A") }),
        ...Array.from({ length: 2 * MAX_ANSWER_ORDER_ROUNDS }, (_, index) =>
          copyOf({ [`new-${index + 1}`]: custom("B", "A") }),
        ),
      ]);

      await restoreAnswerOrder(http, link, createId);

      expect(routes()).toHaveLength(2 * MAX_ANSWER_ORDER_ROUNDS);
    });
  });

  describe("given only answers with a step of the scale out of order", () => {
    it("writes nothing", async () => {
      const link = linkOf({
        q1: [
          answer("Yes", "AGREE"),
          answer("No", "DISAGREE"),
          answer("A"),
          answer("B"),
        ],
      });
      const { http, createId, routes } = setup([
        copyOf({
          "api-q1": [
            ["No", "DISAGREE"],
            ["A", "CUSTOM"],
            ["Yes", "AGREE"],
            ["B", "CUSTOM"],
          ],
        }),
      ]);

      await restoreAnswerOrder(http, link, createId);

      expect(routes()).toEqual([READ]);
    });
  });

  describe("given texts with spaces around them and an answer without a type", () => {
    it("still writes the question out of order over", async () => {
      const link = linkOf({ q1: [answer("A "), answer("B")] });
      const { http, createId, routes } = setup([
        {
          questions: [
            { id: "other", possibleAnswers: [{ text: "X", type: null }] },
            ...copyOf({ "api-q1": custom("B", "A") }).questions,
          ],
        },
        copyOf({ "new-1": custom("A", "B") }),
      ]);

      await restoreAnswerOrder(http, link, createId);

      expect(routes()).toEqual([
        READ,
        "PUT /v1/survey/s1/questions/api-q1",
        READ,
      ]);
    });
  });

  describe("given answers that are not the ones sent", () => {
    it("writes nothing over them", async () => {
      const link = linkOf({ q1: [answer("A"), answer("B")] });
      const { http, createId, routes } = setup([
        copyOf({ "api-q1": custom("B", "C") }),
      ]);

      await restoreAnswerOrder(http, link, createId);

      expect(routes()).toEqual([READ]);
    });
  });

  describe("given no question with two custom answers", () => {
    it("asks for nothing", async () => {
      const link = linkOf({
        q1: [answer("Yes", "AGREE"), answer("No", "DISAGREE")],
      });
      const { http, createId, routes } = setup([copyOf({})]);

      await expect(restoreAnswerOrder(http, link, createId)).resolves.toEqual(
        link,
      );
      expect(routes()).toEqual([]);
    });
  });

  describe("given a copy that cannot be read", () => {
    it.each([500, { questions: "none" }])(
      "leaves it as it is for %j",
      async (copy) => {
        const link = linkOf({ q1: [answer("A"), answer("B")] });
        const { http, createId, routes } = setup([copy]);

        await expect(restoreAnswerOrder(http, link, createId)).resolves.toEqual(
          link,
        );
        expect(routes()).toEqual([READ]);
      },
    );
  });

  describe("given a refused write", () => {
    it("rejects with its error", async () => {
      const link = linkOf({ q1: [answer("A"), answer("B")] });
      const { http, createId } = setup(
        [copyOf({ "api-q1": custom("B", "A") })],
        500,
      );

      await expect(
        restoreAnswerOrder(http, link, createId),
      ).rejects.toMatchObject({ response: { status: 500 } });
    });
  });
});
