import { describe, expect, it } from "vitest";

import type { PublicationLink, SurveyPayload } from "@/types/survey-publish";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { updateSurveyCopy } from "./updateSurveyCopy";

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
  categories: [],
  orientations: [],
  questions: [
    {
      draftId: "q1",
      request: {
        text: { pl: "Pytanie" },
        answerType: "ONE_OF_MANY",
        possibleAnswers: [],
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
      positiveOrientations: [],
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

const linkOf = (
  sent: SurveyPayload,
): PublicationLink & { sent: SurveyPayload } => ({
  draftId: "d1",
  surveyId: "s1",
  status: "draft",
  isPublic: false,
  sent,
  ids: { a1: "api-a1" },
  questionIds: { q1: "api-q1" },
  sectionIds: { m1: "api-m1" },
  orphanedSurveyIds: [],
});

const setup = () => {
  const requests: { route: string; body: unknown }[] = [];
  const http = createAccountHttp(async (config) => {
    requests.push({
      route: `${config.method?.toUpperCase()} ${config.url}`,
      body: config.data ? JSON.parse(config.data as string) : undefined,
    });

    return createApiReply(200, { id: "api-new" })(config);
  });
  let counter = 0;

  return { http, requests, createId: () => `new-${(counter += 1)}` };
};

describe("updateSurveyCopy()", () => {
  describe("given a payload equal to what was sent", () => {
    it("writes nothing and returns the link as it was", async () => {
      const { http, requests, createId } = setup();
      const link = linkOf(PAYLOAD);

      const updated = await updateSurveyCopy(http, link, PAYLOAD, createId);

      expect(requests).toEqual([]);
      expect(updated).toEqual(link);
    });
  });

  describe("given changed fields", () => {
    it("patches the survey with the fields an owner may change", async () => {
      const { http, requests, createId } = setup();
      const next = {
        ...PAYLOAD,
        fields: { ...PAYLOAD.fields, title: { pl: "Nowy tytuł" } },
      };

      const updated = await updateSurveyCopy(
        http,
        linkOf(PAYLOAD),
        next,
        createId,
      );

      expect(requests).toEqual([
        {
          route: "PATCH /v1/survey/s1",
          body: {
            title: { pl: "Nowy tytuł" },
            description: { pl: "Opis" },
            averageFinishTime: 3,
            logoUrl: null,
            imageUrl: null,
            supportedLanguages: ["pl"],
            defaultLanguage: "pl",
          },
        },
      ]);
      expect(updated.sent).toBe(next);
    });
  });

  describe("given a changed question, a new axis and a new section", () => {
    it("writes each part and returns the ids of the new writes", async () => {
      const { http, requests, createId } = setup();
      const next: SurveyPayload = {
        ...PAYLOAD,
        questions: [
          {
            ...PAYLOAD.questions[0],
            request: {
              ...PAYLOAD.questions[0].request,
              text: { pl: "Inne pytanie" },
            },
          },
        ],
        axes: [
          ...PAYLOAD.axes,
          { ...PAYLOAD.axes[0], id: "a2", name: { pl: "Druga oś" } },
        ],
        sections: [
          ...PAYLOAD.sections,
          {
            moduleId: "m2",
            request: { type: "axes", position: 1, axisIds: ["a2"] },
          },
        ],
      };

      const updated = await updateSurveyCopy(
        http,
        linkOf(PAYLOAD),
        next,
        createId,
      );

      expect(requests.map(({ route }) => route)).toEqual([
        "PUT /v1/survey/s1/questions/api-q1",
        "POST /v1/survey/s1/axis",
        "POST /v1/survey/s1/result-sections",
      ]);
      expect(updated).toMatchObject({
        questionIds: { q1: "new-1" },
        ids: { a1: "api-a1", a2: "new-2" },
        sectionIds: { m1: "api-m1", m2: "api-new" },
        sent: next,
      });
      expect(requests[2].body).toMatchObject({ axisIds: ["new-2"] });
    });
  });

  describe("given an axis that was removed", () => {
    it("writes the sections again, as the axis left them", async () => {
      const { http, requests, createId } = setup();
      const next: SurveyPayload = {
        ...PAYLOAD,
        axes: [],
        sections: [
          {
            moduleId: "m1",
            request: { type: "header", position: 0, axisIds: [] },
          },
        ],
      };

      await updateSurveyCopy(http, linkOf(PAYLOAD), next, createId);

      expect(requests.map(({ route }) => route)).toEqual([
        "DELETE /v1/survey/s1/axis/api-a1",
        "PUT /v1/survey/s1/result-sections/api-m1",
      ]);
    });
  });

  describe("given added, changed and removed orientations and categories", () => {
    const sent: SurveyPayload = {
      ...PAYLOAD,
      categories: [
        { id: "c1", name: { pl: "Gospodarka" }, weight: 1, isHidden: false },
        { id: "c2", name: { pl: "Kultura" }, weight: 1, isHidden: false },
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
        {
          id: "o2",
          type: "IDEOLOGY",
          generalName: { pl: "Dwa" },
          description: { pl: "" },
          color: "#445566",
          isHidden: false,
          isOfficial: false,
          linkedOrientations: [],
        },
      ],
      questions: [
        {
          draftId: "q1",
          request: {
            categoryId: "c2",
            text: { pl: "Pytanie" },
            answerType: "ONE_OF_MANY",
            possibleAnswers: [
              {
                text: { pl: "Tak" },
                type: "CUSTOM",
                weight: 1,
                orientationIds: ["o2"],
              },
            ],
          },
        },
      ],
    };
    const next: SurveyPayload = {
      ...sent,
      categories: [
        {
          id: "c1",
          name: { pl: "Gospodarka i praca" },
          weight: 1,
          isHidden: false,
        },
        { id: "c3", name: { pl: "Ekologia" }, weight: 1, isHidden: false },
      ],
      orientations: [
        { ...sent.orientations[0], color: "#000000" },
        { ...sent.orientations[1], id: "o3", generalName: { pl: "Trzy" } },
      ],
      questions: [
        {
          draftId: "q1",
          request: {
            categoryId: "c3",
            text: { pl: "Pytanie" },
            answerType: "ONE_OF_MANY",
            possibleAnswers: [
              {
                text: { pl: "Tak" },
                type: "CUSTOM",
                weight: 1,
                orientationIds: ["o3"],
              },
            ],
          },
        },
      ],
    };
    const link = {
      ...linkOf(sent),
      ids: {
        a1: "api-a1",
        c1: "api-c1",
        c2: "api-c2",
        o1: "api-o1",
        o2: "api-o2",
      },
    };

    it("writes them in place and removes what was dropped once nothing uses it", async () => {
      const { http, requests, createId } = setup();

      const updated = await updateSurveyCopy(http, link, next, createId);

      expect(requests.map(({ route }) => route)).toEqual([
        "PUT /v1/survey/s1/categories/api-c1",
        "POST /v1/survey/s1/categories",
        "POST /v1/survey/s1/orientations",
        "PUT /v1/survey/s1/orientations/api-o1",
        "PUT /v1/survey/s1/questions/api-q1",
        "DELETE /v1/survey/s1/orientations/api-o2",
        "DELETE /v1/survey/s1/categories/api-c2",
      ]);
      expect(requests[4].body).toMatchObject({
        id: "new-3",
        categoryId: "new-1",
        possibleAnswers: [{ orientationIds: ["new-2"] }],
      });
      expect(updated).toMatchObject({
        surveyId: "s1",
        ids: {
          a1: "api-a1",
          c1: "api-c1",
          c3: "new-1",
          o1: "api-o1",
          o3: "new-2",
        },
        questionIds: { q1: "new-3" },
        sent: next,
      });
      expect(updated.ids).not.toHaveProperty("o2");
      expect(updated.ids).not.toHaveProperty("c2");
    });
  });
});
