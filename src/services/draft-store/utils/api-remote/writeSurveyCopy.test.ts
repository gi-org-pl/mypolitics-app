import { describe, expect, it, vi } from "vitest";

import type { PublicationLink, SurveyPayload } from "@/types/survey-publish";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { OwnershipError } from "./OwnershipError";
import { writeSurveyCopy } from "./writeSurveyCopy";

const PAYLOAD: SurveyPayload = {
  fields: {
    title: { pl: "Tytuł" },
    description: { pl: "Opis" },
    type: "COMMUNITY",
    isPublic: false,
    averageFinishTime: 3,
    supportedLanguages: ["pl"],
    defaultLanguage: "pl",
  },
  categories: [
    { id: "c1", name: { pl: "Kategoria" }, weight: 1, isHidden: false },
  ],
  orientations: [
    {
      id: "o1",
      type: "IDEOLOGY",
      generalName: { pl: "Jeden" },
      description: { pl: "" },
      color: "#112233",
      isHidden: false,
      isOfficial: false,
      linkedOrientations: [],
    },
  ],
  questions: [
    {
      draftId: "q1",
      request: {
        categoryId: "c1",
        text: { pl: "Pytanie" },
        answerType: "ONE_OF_MANY",
        possibleAnswers: [
          {
            text: { pl: "Tak" },
            type: "CUSTOM",
            weight: 1,
            orientationIds: ["o1"],
          },
        ],
      },
    },
  ],
  axes: [
    {
      id: "a1",
      name: { pl: "Oś" },
      description: "",
      type: "axis",
      isMain: false,
      positiveOrientations: ["o1"],
      negativeOrientations: [],
    },
  ],
  sections: [
    {
      moduleId: "m1",
      request: { type: "header", position: 0, axisIds: ["a1"] },
    },
  ],
};

const CREATOR = { accountId: "account-1", isAdmin: false, isAuthor: true };

const owned = (status: string, id = "api-survey") => [
  {
    id,
    title: "Quiz",
    createdAt: "2026-12-06T08:00:00.000Z",
    isPublic: false,
    status,
    reviewNote: null,
  },
];

const setup = ({
  surveyAnswer = { id: "api-survey" } as unknown,
  ownedList = owned("DRAFT"),
  failOn,
}: {
  surveyAnswer?: unknown;
  ownedList?: unknown;
  failOn?: string;
} = {}) => {
  const requests: { route: string; body: unknown }[] = [];
  let sectionCount = 0;
  const http = createAccountHttp(async (config) => {
    const route = `${config.method?.toUpperCase()} ${config.url}`;

    requests.push({
      route,
      body: config.data ? JSON.parse(config.data as string) : undefined,
    });

    if (route === failOn) return createApiReply(500)(config);
    if (route === "POST /v1/survey")
      return createApiReply(200, surveyAnswer)(config);
    if (route === "GET /v1/account/me/surveys")
      return createApiReply(200, ownedList)(config);
    if (route === "GET /v1/survey/api-survey/review")
      return createApiReply(200, {
        ...owned("DRAFT")[0],
        type: "COMMUNITY",
        tags: [],
        ownerAccountId: null,
        previousVersionId: null,
      })(config);
    if (route.startsWith("POST /v1/survey/api-survey/result-sections"))
      return createApiReply(200, { id: `api-section-${(sectionCount += 1)}` })(
        config,
      );

    return createApiReply(200, {})(config);
  });
  let counter = 0;
  const createId = () => `new-${(counter += 1)}`;

  return { http, requests, createId };
};

describe("writeSurveyCopy()", () => {
  describe("given a payload", () => {
    it("writes the survey, its axes and its sections in the API's order", async () => {
      const { http, requests, createId } = setup();

      await writeSurveyCopy(http, "d1", PAYLOAD, {
        createId,
        sender: CREATOR,
        onProgress: vi.fn(),
      });

      expect(requests.map(({ route }) => route)).toEqual([
        "POST /v1/survey",
        "GET /v1/account/me/surveys",
        "POST /v1/survey/api-survey/axis",
        "POST /v1/survey/api-survey/result-sections",
      ]);
    });

    it("gives every part an id of its own and sends the references remapped", async () => {
      const { http, requests, createId } = setup();

      const link = await writeSurveyCopy(http, "d1", PAYLOAD, {
        createId,
        sender: CREATOR,
        onProgress: vi.fn(),
      });

      // Categories, orientations and axes first, then the questions.
      expect(link.ids).toEqual({ c1: "new-1", o1: "new-2", a1: "new-3" });
      expect(link.questionIds).toEqual({ q1: "new-4" });
      expect(requests[0].body).toMatchObject({
        title: { pl: "Tytuł" },
        categories: [{ id: "new-1", weight: 1 }],
        orientations: [{ id: "new-2" }],
        questions: [
          {
            id: "new-4",
            categoryId: "new-1",
            possibleAnswers: [{ orientationIds: ["new-2"] }],
          },
        ],
      });
      expect(requests[2].body).toMatchObject({
        id: "new-3",
        positiveOrientations: ["new-2"],
      });
      expect(requests[3].body).toMatchObject({ axisIds: ["new-3"] });
    });

    it("returns a draft copy that remembers what was sent", async () => {
      const { http, createId } = setup();

      await expect(
        writeSurveyCopy(http, "d1", PAYLOAD, {
          createId,
          onProgress: vi.fn(),
          sender: CREATOR,
        }),
      ).resolves.toMatchObject({
        draftId: "d1",
        surveyId: "api-survey",
        status: "draft",
        isPublic: false,
        sent: PAYLOAD,
        sectionIds: { m1: "api-section-1" },
        orphanedSurveyIds: [],
      });
    });

    it("tells of the survey before anything more is written", async () => {
      const { http, createId } = setup();
      const onProgress = vi.fn();

      await writeSurveyCopy(http, "d1", PAYLOAD, {
        createId,
        onProgress,
        sender: CREATOR,
      });

      expect(onProgress).toHaveBeenCalledTimes(1);
      expect(onProgress).toHaveBeenCalledWith(
        expect.objectContaining({ surveyId: "api-survey", sent: null }),
      );
    });
  });

  describe("given more questions than one request takes", () => {
    it("adds the ones that do not fit one by one, before the axes", async () => {
      const { http, requests, createId } = setup();
      const [question] = PAYLOAD.questions;
      const questions = ["q1", "q2", "q3"].map((draftId) => ({
        draftId,
        request: { ...question.request, text: { pl: "a".repeat(400_000) } },
      }));

      const link = await writeSurveyCopy(
        http,
        "d1",
        { ...PAYLOAD, questions },
        { createId, sender: CREATOR, onProgress: vi.fn() },
      );

      expect(requests.map(({ route }) => route)).toEqual([
        "POST /v1/survey",
        "GET /v1/account/me/surveys",
        "POST /v1/survey/api-survey/questions",
        "POST /v1/survey/api-survey/axis",
        "POST /v1/survey/api-survey/result-sections",
      ]);
      expect(requests[0].body).toMatchObject({
        questions: [{ id: link.questionIds.q1 }, { id: link.questionIds.q2 }],
      });
      expect(requests[2].body).toMatchObject({
        id: link.questionIds.q3,
        categoryId: link.ids.c1,
        possibleAnswers: [{ orientationIds: [link.ids.o1] }],
      });
    });
  });

  describe("given an admin session", () => {
    it("makes the admin the owner of the new survey before the rest is written", async () => {
      const { http, requests, createId } = setup({ ownedList: [] });

      await writeSurveyCopy(http, "d1", PAYLOAD, {
        createId,
        onProgress: vi.fn(),
        sender: { accountId: "account-1", isAdmin: true, isAuthor: true },
      });

      expect(requests.map(({ route }) => route).slice(0, 4)).toEqual([
        "POST /v1/survey",
        "GET /v1/survey/api-survey/review",
        "PUT /v1/survey/api-survey/owner",
        "POST /v1/survey/api-survey/axis",
      ]);
    });
  });

  describe("given a copy it replaces", () => {
    it("keeps the earlier copies as orphaned", async () => {
      const { http, createId } = setup();
      const previous = {
        surveyId: "old",
        orphanedSurveyIds: ["older"],
      } as PublicationLink;

      const link = await writeSurveyCopy(http, "d1", PAYLOAD, {
        createId,
        sender: CREATOR,
        previous,
        onProgress: vi.fn(),
      });

      expect(link.orphanedSurveyIds).toEqual(["older", "old"]);
    });
  });

  describe("given a survey that is not the person's draft", () => {
    it.each([
      ["a survey that is approved", owned("PUBLISHED")],
      ["a survey the account does not list", owned("DRAFT", "other")],
    ])("rejects for %s before writing axes", async (_, ownedList) => {
      const { http, requests, createId } = setup({ ownedList });
      const onProgress = vi.fn();

      await expect(
        writeSurveyCopy(http, "d1", PAYLOAD, {
          createId,
          onProgress,
          sender: CREATOR,
        }),
      ).rejects.toBeInstanceOf(OwnershipError);
      expect(onProgress).toHaveBeenCalledTimes(1);
      expect(requests.map(({ route }) => route)).toEqual([
        "POST /v1/survey",
        "GET /v1/account/me/surveys",
      ]);
    });
  });

  describe("given an API that fails to make the survey", () => {
    it("rejects without telling of a survey", async () => {
      const { http, createId } = setup({ failOn: "POST /v1/survey" });
      const onProgress = vi.fn();

      await expect(
        writeSurveyCopy(http, "d1", PAYLOAD, {
          createId,
          onProgress,
          sender: CREATOR,
        }),
      ).rejects.toThrow();
      expect(onProgress).not.toHaveBeenCalled();
    });
  });

  describe("given an answer to the survey that has no id", () => {
    it("rejects", async () => {
      const { http, createId } = setup({ surveyAnswer: {} });

      await expect(
        writeSurveyCopy(http, "d1", PAYLOAD, {
          createId,
          onProgress: vi.fn(),
          sender: CREATOR,
        }),
      ).rejects.toThrow();
    });
  });

  describe("given an API that fails on an axis", () => {
    it("rejects after the survey was reported", async () => {
      const { http, createId } = setup({
        failOn: "POST /v1/survey/api-survey/axis",
      });
      const onProgress = vi.fn();

      await expect(
        writeSurveyCopy(http, "d1", PAYLOAD, {
          createId,
          onProgress,
          sender: CREATOR,
        }),
      ).rejects.toThrow();
      expect(onProgress).toHaveBeenCalledTimes(1);
    });
  });
});
