import { type AxiosAdapter, AxiosError } from "axios";
import { describe, expect, it } from "vitest";

import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import { toCopyFingerprint } from "@/services/draft-store/utils/account-sync/toCopyFingerprint";
import { toSurveyPayload } from "@/services/draft-store/utils/api-publish/toSurveyPayload";
import { SurveyLoadStatus } from "@/types/survey";
import type { PublicationLink, SurveyPayload } from "@/types/survey-publish";
import {
  AXIS_ID,
  createTestDraft,
  MODULE_ID,
  ORIENTATION_A,
  ORIENTATION_B,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { remapIds } from "./remapIds";
import { resumeSurveyCopy } from "./resumeSurveyCopy";

const IDS = {
  [ORIENTATION_A]: "api-orientation-a",
  [ORIENTATION_B]: "api-orientation-b",
  [AXIS_ID]: "api-axis",
};
const QUESTION_IDS = { [QUESTION_ID]: "api-question" };
const SECTION_IDS = { [MODULE_ID]: "api-section" };

const createPayload = (): SurveyPayload => {
  const built = toSurveyPayload(createTestDraft());

  if (!built.ok) throw new Error("The test draft has no payload");

  return built.payload;
};

const SENT = createPayload();
const ATTEMPT: SurveyPayload = {
  ...SENT,
  fields: { ...SENT.fields, title: { pl: "Nowy tytuł" } },
  questions: SENT.questions.map((question) => ({
    ...question,
    request: { ...question.request, text: { pl: "Nowe pytanie" } },
  })),
};

// What the API answers of a copy that holds this payload, in Polish.
const toAnswer = (payload: SurveyPayload) => {
  const copy = remapIds(payload, { ...IDS, ...QUESTION_IDS, ...SECTION_IDS });

  return {
    survey: {
      ...copy.fields,
      id: "s1",
      status: "DRAFT",
      title: copy.fields.title.pl,
      description: copy.fields.description.pl,
      categories: copy.categories.map((category) => ({
        ...category,
        name: category.name.pl,
      })),
      orientations: copy.orientations.map((orientation) => ({
        ...orientation,
        generalName: orientation.generalName.pl,
        description: orientation.description.pl,
        explanation: null,
        longDescription: null,
        slogan: null,
        website: null,
        logoUrl: null,
        avatar: null,
      })),
      axis: copy.axes.map((axis, position) => ({
        ...axis,
        position,
        name: axis.name.pl,
      })),
      questions: copy.questions.map(({ draftId, request }, position) => ({
        ...request,
        id: draftId,
        position,
        status: "LIVE",
        text: request.text.pl,
        explanation: null,
        possibleAnswers: request.possibleAnswers.map((answer, index) => ({
          ...answer,
          id: `${draftId}-${index}`,
          text: answer.text.pl,
        })),
      })),
    },
    sections: copy.sections.map(({ moduleId, request }) => ({
      ...request,
      id: moduleId,
      copies: [],
    })),
  };
};

const toFingerprint = (payload: SurveyPayload): string => {
  const { survey, sections } = toAnswer(payload);

  return toCopyFingerprint(survey, sections);
};

const createLink = (
  overrides: Partial<PublicationLink> = {},
): PublicationLink => ({
  draftId: createTestDraft().id,
  surveyId: "s1",
  status: "draft",
  isPublic: false,
  sent: SENT,
  ids: IDS,
  questionIds: QUESTION_IDS,
  sectionIds: SECTION_IDS,
  orphanedSurveyIds: [],
  ...overrides,
});

// The payload with these custom answers in every question. A number is the
// weight of an answer.
const withAnswers = (
  payload: SurveyPayload,
  answers: [text: string, weight: number][],
): SurveyPayload => ({
  ...payload,
  questions: payload.questions.map((question) => ({
    ...question,
    request: {
      ...question.request,
      possibleAnswers: answers.map(([text, weight]) => ({
        text: { pl: text },
        type: "CUSTOM",
        weight,
        orientationIds: [ORIENTATION_A],
      })),
    },
  })),
});

const resume = (
  link: PublicationLink,
  held: SurveyPayload,
  {
    attempt = ATTEMPT,
    status = "DRAFT",
    owned = ["s1"],
    isReadable = true,
    replaced = {},
  }: {
    attempt?: SurveyPayload;
    status?: string;
    owned?: string[];
    isReadable?: boolean;
    replaced?: Record<string, AxiosAdapter>;
  } = {},
) => {
  const { survey, sections } = toAnswer(held);
  const routes: Record<string, AxiosAdapter> = {
    "GET /v1/survey/s1": createApiReply(200, { ...survey, status }),
    "GET /v1/survey/s1/result-sections": createApiReply(200, sections),
    "GET /v1/account/me/surveys": createApiReply(
      200,
      owned.map((id) => ({
        id,
        title: "Quiz",
        createdAt: "2026-12-06T08:00:00.000Z",
        isPublic: false,
        status: "DRAFT",
        reviewNote: null,
      })),
    ),
    ...replaced,
  };

  return resumeSurveyCopy(
    createAccountHttp(routeRequests(routes)),
    { ...link, attempt },
    {
      read: async (surveyId, language) =>
        isReadable
          ? readSurvey(survey, sections, surveyId, language, { isDraft: true })
          : { status: SurveyLoadStatus.Failed },
      sender: { accountId: "account-1", isAdmin: false, isAuthor: true },
    },
  );
};

describe("resumeSurveyCopy()", () => {
  describe("given an update that broke off", () => {
    // The title was written, the question was not.
    const half: SurveyPayload = { ...SENT, fields: ATTEMPT.fields };

    it("goes on from what the API holds, in the draft's ids, while the copy is as it was left", async () => {
      const link = createLink({ fingerprint: toFingerprint(half) });

      await expect(resume(link, half)).resolves.toEqual({
        ok: true,
        value: { ...link, sent: half },
      });
    });

    it("keeps the API's id of a part the link does not know", async () => {
      const link = createLink({
        fingerprint: toFingerprint(half),
        questionIds: { [QUESTION_ID]: "api-question-before" },
      });

      await expect(resume(link, half)).resolves.toMatchObject({
        ok: true,
        value: {
          sent: { questions: [{ draftId: "api-question" }] },
          questionIds: { "api-question": "api-question" },
        },
      });
    });

    it("goes on from a copy that holds all that was being written, whatever was known of it", async () => {
      const link = createLink({ fingerprint: toFingerprint(SENT) });

      await expect(resume(link, ATTEMPT)).resolves.toEqual({
        ok: true,
        value: {
          ...link,
          sent: ATTEMPT,
          fingerprint: toFingerprint(ATTEMPT),
        },
      });
    });

    it.each([
      ["has another fingerprint", "before"],
      ["has no known fingerprint", undefined],
    ])("has moved on when the copy %s", async (_, fingerprint) => {
      await expect(resume(createLink({ fingerprint }), half)).resolves.toEqual({
        ok: false,
        error: "moved-on",
      });
    });

    it("has moved on when the copy lacks a section of what was being written", async () => {
      await expect(
        resume(createLink(), { ...ATTEMPT, sections: [] }),
      ).resolves.toEqual({ ok: false, error: "moved-on" });
    });

    it("has moved on when the copy waits for review", async () => {
      const link = createLink({ fingerprint: toFingerprint(half) });

      await expect(
        resume(link, half, { status: "READY_FOR_REVIEW" }),
      ).resolves.toEqual({ ok: false, error: "moved-on" });
    });

    it("is unreachable when the copy cannot be read back", async () => {
      const link = createLink({ fingerprint: toFingerprint(half) });

      await expect(resume(link, half, { isReadable: false })).resolves.toEqual({
        ok: false,
        error: "unreachable",
      });
    });

    it.each(["GET /v1/survey/s1", "GET /v1/survey/s1/result-sections"])(
      "is given up when the copy is gone: %s answers 404",
      async (route) => {
        const link = createLink({ fingerprint: toFingerprint(half) });

        await expect(
          resume(link, half, { replaced: { [route]: createApiReply(404) } }),
        ).resolves.toEqual({ ok: true, value: { ...link, sent: null } });
      },
    );

    it.each<[string, AxiosAdapter]>([
      ["no connection", createApiError(AxiosError.ERR_NETWORK)],
      ["a timeout", createApiError(AxiosError.ETIMEDOUT)],
      ["401", createApiReply(401)],
      ["403", createApiReply(403)],
      ["429", createApiReply(429)],
      ["500", createApiReply(500)],
      ["503", createApiReply(503)],
    ])("rejects, so the link stays as it is, on %s", async (_, reply) => {
      const link = createLink({ fingerprint: toFingerprint(half) });

      await expect(
        resume(link, half, { replaced: { "GET /v1/survey/s1": reply } }),
      ).rejects.toBeDefined();
    });
  });

  describe("given a new survey that was never whole", () => {
    const start: SurveyPayload = { ...ATTEMPT, sections: [] };
    const link = createLink({ sent: null, sectionIds: {} });

    it("goes on from the part that was written", async () => {
      await expect(resume(link, start)).resolves.toEqual({
        ok: true,
        value: { ...link, sent: start, fingerprint: toFingerprint(start) },
      });
    });

    it("goes on from a survey whose questions were still being written", async () => {
      const held = { ...start, questions: [], axes: [] };

      await expect(resume(link, held)).resolves.toMatchObject({
        ok: true,
        value: {
          surveyId: link.surveyId,
          sent: held,
          questionIds: {},
          fingerprint: toFingerprint(held),
        },
      });
    });

    it.each([
      ["was changed since", { ...start, fields: SENT.fields }, {}],
      ["is not the sender's", start, { owned: [] }],
      ["waits for review", start, { status: "READY_FOR_REVIEW" }],
    ])("is given up when it %s", async (_, held, options) => {
      await expect(resume(link, held, options)).resolves.toEqual({
        ok: true,
        value: link,
      });
    });

    it("goes on when the API lists the answers in another order, and tells that order", async () => {
      const held = withAnswers(start, [
        ["Tak", 1],
        ["Nie", 2],
        ["Tak", 3],
      ]);
      const attempt = withAnswers(ATTEMPT, [
        ["Tak", 3],
        ["Tak", 1],
        ["Nie", 2],
      ]);

      await expect(resume(link, held, { attempt })).resolves.toEqual({
        ok: true,
        value: { ...link, sent: held, fingerprint: toFingerprint(held) },
      });
    });

    it.each<[string, [text: string, weight: number][]]>([
      [
        "has another text",
        [
          ["Tak", 1],
          ["Tak", 1],
          ["Może", 1],
        ],
      ],
      [
        "has another weight",
        [
          ["Tak", 1],
          ["Tak", 2],
          ["Nie", 1],
        ],
      ],
      [
        "is there another number of times",
        [
          ["Tak", 1],
          ["Nie", 1],
          ["Nie", 1],
        ],
      ],
      [
        "is missing",
        [
          ["Tak", 1],
          ["Nie", 1],
        ],
      ],
    ])("is given up when an answer %s", async (_, answers) => {
      const attempt = withAnswers(ATTEMPT, [
        ["Tak", 1],
        ["Tak", 1],
        ["Nie", 1],
      ]);

      await expect(
        resume(link, withAnswers(start, answers), { attempt }),
      ).resolves.toEqual({ ok: true, value: link });
    });
  });
});
