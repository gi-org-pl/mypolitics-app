import type { AxiosAdapter } from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import { toSurveyPayload } from "@/services/draft-store/utils/api-publish/toSurveyPayload";
import { remapIds } from "@/services/draft-store/utils/api-remote/remapIds";
import { importDraftFile } from "@/services/draft-store/utils/importDraftFile";
import type { QuizDraft } from "@/types/quiz-draft";
import { SurveyLoadStatus } from "@/types/survey";
import type {
  PublicationLink,
  PublicationLinks,
  SurveyPayload,
} from "@/types/survey-publish";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { createMemoryDraftStore } from "./createMemoryDraftStore";
import { createPublishingDraftStore } from "./createPublishingDraftStore";
import { createSurveyApiRemote } from "./createSurveyApiRemote";

vi.mock("@/services/draft-store/utils/api-publish/toSurveyPayload", () => ({
  toSurveyPayload: vi.fn(),
}));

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

const ACCOUNT = {
  id: "account-1",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  language: "pl",
  status: "ACTIVE",
  termsVersion: "2026-10-01",
  termsAcceptedAt: "2026-10-01",
  emailVerifiedAt: "2026-10-01",
  termsUpToDate: true,
  mfaEnabled: false,
  signedInWith: "google",
  createdAt: "2026-10-01",
  roles: ["CREATOR"],
};

const owned = (
  id: string,
  status: string = "DRAFT",
  extra: { isPublic?: boolean; reviewNote?: string | null } = {},
) => ({
  id,
  title: "Quiz",
  createdAt: "2026-12-06T08:00:00.000Z",
  isPublic: false,
  status,
  reviewNote: null,
  ...extra,
});

const READY_FOR_REVIEW = { status: "READY_FOR_REVIEW", reviewNote: null };

// The API of a creator who sends a first quiz, unless a route is replaced.
const happyRoutes = (): Record<string, AxiosAdapter> => ({
  "GET /v1/account/me": createApiReply(200, ACCOUNT),
  "POST /v1/survey": createApiReply(200, { id: "api-1" }),
  "GET /v1/account/me/surveys": createApiReply(200, [owned("api-1")]),
  "POST /v1/survey/api-1/axis": createApiReply(200, {}),
  "POST /v1/survey/api-1/result-sections": createApiReply(200, {
    id: "section-1",
  }),
  "PUT /v1/survey/api-1/owner": createApiReply(200, {}),
  "PUT /v1/survey/api-1/status": createApiReply(200, READY_FOR_REVIEW),
});

const setup = (
  replaced: Record<string, AxiosAdapter> = {},
  read?: Parameters<typeof createSurveyApiRemote>[2],
) => {
  const requests: { route: string; body: unknown }[] = [];
  const routes = { ...happyRoutes(), ...replaced };
  const adapter = routeRequests(routes);
  const http = createAccountHttp((config) => {
    requests.push({
      route: `${config.method?.toUpperCase()} ${config.url}`,
      body: config.data ? JSON.parse(config.data as string) : undefined,
    });

    return adapter(config);
  });
  let counter = 0;
  const remote = createSurveyApiRemote(
    http,
    () => `new-${(counter += 1)}`,
    read,
  );

  return {
    remote,
    requests,
    routesCalled: () => requests.map(({ route }) => route),
  };
};

const sentLink = (
  overrides: Partial<PublicationLink> = {},
): PublicationLink => ({
  draftId: "d1",
  surveyId: "api-old",
  status: "draft",
  isPublic: false,
  sent: PAYLOAD,
  ids: { c1: "old-c1", o1: "old-o1", a1: "old-a1" },
  questionIds: { q1: "old-q1" },
  sectionIds: { m1: "old-m1" },
  orphanedSurveyIds: [],
  ...overrides,
});

// What the API answers of the copy of `sentLink`, with this title.
const oldCopyRoutes = (title: string): Record<string, AxiosAdapter> => ({
  "GET /v1/survey/api-old": createApiReply(200, { status: "DRAFT", title }),
  "GET /v1/survey/api-old/result-sections": createApiReply(200, []),
});

// The copy of `sentLink` read back from the API, with this title.
const readOldCopy = (title: string) =>
  readSurvey(
    {
      title,
      type: "COMMUNITY",
      averageFinishTime: 3,
      supportedLanguages: ["pl"],
      defaultLanguage: "pl",
      categories: [{ id: "old-c1", name: "Kategoria", weight: 1 }],
      orientations: [{ id: "old-o1", type: "IDEOLOGY", generalName: "Jeden" }],
      axis: [
        {
          id: "old-a1",
          name: "Oś",
          positiveOrientations: ["old-o1"],
          negativeOrientations: [],
        },
      ],
      questions: [
        {
          id: "old-q1",
          categoryId: "old-c1",
          text: "Pytanie",
          status: "LIVE",
          possibleAnswers: [
            {
              id: "old-answer",
              text: "Tak",
              weight: 1,
              orientationIds: ["old-o1"],
            },
          ],
        },
      ],
    },
    [{ id: "old-m1", type: "header", position: 0, axisIds: ["old-a1"] }],
    "api-old",
    "pl",
    { isDraft: true },
  );

// The survey "api-1" read back as a first send that broke off left it: with
// the ids it was given, no axis and no section.
const readBareCopy = (
  ids: PublicationLink["ids"],
  questionIds: PublicationLink["questionIds"],
) =>
  readSurvey(
    {
      title: "Tytuł",
      type: "COMMUNITY",
      averageFinishTime: 3,
      supportedLanguages: ["pl"],
      defaultLanguage: "pl",
      categories: [{ id: ids.c1, name: "Kategoria", weight: 1 }],
      orientations: [{ id: ids.o1, type: "IDEOLOGY", generalName: "Jeden" }],
      axis: [],
      questions: [
        {
          id: questionIds.q1,
          categoryId: ids.c1,
          text: "Pytanie",
          status: "LIVE",
          possibleAnswers: [
            {
              id: "answer-1",
              text: "Tak",
              weight: 1,
              orientationIds: [ids.o1],
            },
          ],
        },
      ],
    },
    [],
    "api-1",
    "pl",
    { isDraft: true },
  );

describe("createSurveyApiRemote()", () => {
  beforeEach(() => {
    vi.mocked(toSurveyPayload).mockReset();
    vi.mocked(toSurveyPayload).mockReturnValue({ ok: true, payload: PAYLOAD });
  });

  describe("publish() given no session", () => {
    it.each([
      ["a refusal of the session", createApiReply(401)],
      ["an API that cannot be reached", createApiError("ERR_NETWORK")],
    ])("is signed-out for %s, and writes nothing", async (_, reply) => {
      const { remote, routesCalled } = setup({ "GET /v1/account/me": reply });

      await expect(remote.publish(createTestDraft())).resolves.toEqual({
        ok: false,
        error: "signed-out",
        link: undefined,
      });
      expect(routesCalled()).toEqual(["GET /v1/account/me"]);
    });
  });

  describe("publish() given an admin", () => {
    const admin = {
      "GET /v1/account/me": createApiReply(200, {
        ...ACCOUNT,
        roles: ["CREATOR", "ADMIN"],
      }),
    };
    const WITH_IMAGES: SurveyPayload = {
      ...PAYLOAD,
      fields: {
        ...PAYLOAD.fields,
        logoUrl: "https://cdn.example.com/logo.png",
      },
    };

    // The API gives an admin session's new survey no owner: its review read
    // finds the survey, the account's list does not.
    const ownerless = (status = "DRAFT") =>
      createApiReply(200, {
        ...owned("api-1", status),
        type: "COMMUNITY",
        tags: [],
        ownerAccountId: null,
        previousVersionId: null,
      });

    it("sends a draft with no copy as the admin's own new survey, with the logo and the banner", async () => {
      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: true,
        payload: WITH_IMAGES,
      });
      const { remote, requests, routesCalled } = setup({
        ...admin,
        "GET /v1/account/me/surveys": createApiReply(200, []),
        "GET /v1/survey/api-1/review": ownerless(),
      });

      await expect(remote.publish(createTestDraft())).resolves.toMatchObject({
        ok: true,
        value: { surveyId: "api-1", status: "in_review" },
      });
      expect(routesCalled()).toEqual([
        "GET /v1/account/me",
        "POST /v1/survey",
        "GET /v1/survey/api-1/review",
        "PUT /v1/survey/api-1/owner",
        "POST /v1/survey/api-1/axis",
        "POST /v1/survey/api-1/result-sections",
        "GET /v1/survey/api-1",
        "GET /v1/survey/api-1/result-sections",
        "PUT /v1/survey/api-1/status",
      ]);
      expect(
        requests.find(({ route }) => route === "POST /v1/survey")?.body,
      ).toMatchObject({ logoUrl: "https://cdn.example.com/logo.png" });
      expect(
        requests.find(({ route }) => route === "PUT /v1/survey/api-1/owner")
          ?.body,
      ).toEqual({
        accountId: "account-1",
        reason: "Quiz utworzony w edytorze",
      });
    });

    it("keeps the new survey whose owner was not set, and gives it one with the next send", async () => {
      const started = {
        ...admin,
        "GET /v1/survey/api-1/review": ownerless(),
        "GET /v1/survey/api-1": createApiReply(200, { status: "DRAFT" }),
        "GET /v1/survey/api-1/result-sections": createApiReply(200, []),
      };
      const broken = setup({
        ...started,
        "PUT /v1/survey/api-1/owner": createApiReply(500),
      });
      const failed = await broken.remote.publish(createTestDraft());

      expect(failed).toMatchObject({
        ok: false,
        link: { surveyId: "api-1", sent: null, attempt: PAYLOAD },
      });
      expect(broken.routesCalled()).not.toContain(
        "PUT /v1/survey/api-1/status",
      );
      if (failed.ok) return;

      const { ids, questionIds } = failed.link ?? sentLink();
      const { remote, routesCalled } = setup(started, async () =>
        readBareCopy(ids, questionIds),
      );

      vi.mocked(toSurveyPayload)
        .mockReturnValueOnce({ ok: true, payload: PAYLOAD })
        .mockReturnValueOnce({
          ok: true,
          payload: remapIds(
            { ...PAYLOAD, axes: [], sections: [] },
            { ...ids, ...questionIds },
          ),
        });

      await expect(
        remote.publish(createTestDraft(), failed.link),
      ).resolves.toMatchObject({
        ok: true,
        value: { surveyId: "api-1", orphanedSurveyIds: [] },
      });
      expect(
        routesCalled().filter((route) => !route.startsWith("GET ")),
      ).toEqual([
        "PUT /v1/survey/api-1/owner",
        "POST /v1/survey/api-1/axis",
        "POST /v1/survey/api-1/result-sections",
        "PUT /v1/survey/api-1/status",
      ]);
    });

    it("does not become the owner of a survey that replaces another account's copy", async () => {
      const { remote, routesCalled } = setup({
        ...admin,
        "GET /v1/survey/api-1/review": ownerless(),
      });

      await expect(
        remote.publish(
          createTestDraft(),
          sentLink({ status: "approved", accountId: "account-2" }),
        ),
      ).resolves.toMatchObject({
        ok: true,
        value: { surveyId: "api-1", accountId: "account-2" },
      });
      expect(routesCalled()).toContain("POST /v1/survey");
      expect(routesCalled()).not.toContain("PUT /v1/survey/api-1/owner");
    });

    it("writes nothing more to a new survey that is not a draft", async () => {
      const { remote, routesCalled } = setup({
        ...admin,
        "GET /v1/survey/api-1/review": ownerless("PUBLISHED"),
      });

      await expect(remote.publish(createTestDraft())).resolves.toMatchObject({
        ok: false,
        error: "refused",
        link: { surveyId: "api-1", sent: null },
      });
      expect(routesCalled()).not.toContain("POST /v1/survey/api-1/axis");
    });

    it("sends a new survey when the copy cannot take the change in place", async () => {
      const { remote, routesCalled } = setup({
        ...admin,
        "GET /v1/survey/api-1/review": ownerless(),
      });

      await expect(
        remote.publish(createTestDraft(), sentLink({ status: "approved" })),
      ).resolves.toMatchObject({
        ok: true,
        value: { surveyId: "api-1", orphanedSurveyIds: ["api-old"] },
      });
      expect(routesCalled()).toContain("POST /v1/survey");
    });

    it("updates a copy in place, with the logo and the banner", async () => {
      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: true,
        payload: WITH_IMAGES,
      });
      const { remote, requests } = setup({
        ...admin,
        "PATCH /v1/survey/api-old": createApiReply(200, {}),
        "PUT /v1/survey/api-old/status": createApiReply(200, READY_FOR_REVIEW),
      });

      await expect(
        remote.publish(createTestDraft(), sentLink()),
      ).resolves.toMatchObject({ ok: true });
      expect(requests.map(({ route }) => route)).not.toContain(
        "POST /v1/survey",
      );
      expect(
        requests.find(({ route }) => route === "PATCH /v1/survey/api-old")
          ?.body,
      ).toMatchObject({
        logoUrl: "https://cdn.example.com/logo.png",
        imageUrl: null,
      });
    });
  });

  describe("publish() given an admin who is also a creator, signed in with a password", () => {
    const WITH_IMAGES: SurveyPayload = {
      ...PAYLOAD,
      fields: {
        ...PAYLOAD.fields,
        logoUrl: "https://cdn.example.com/logo.png",
      },
    };

    it("sends a new survey as a creator, without the images", async () => {
      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: true,
        payload: WITH_IMAGES,
      });
      const { remote, requests } = setup({
        "GET /v1/account/me": createApiReply(200, {
          ...ACCOUNT,
          roles: ["CREATOR", "ADMIN"],
          signedInWith: "password",
        }),
      });

      await expect(remote.publish(createTestDraft())).resolves.toMatchObject({
        ok: true,
      });

      const created = requests.find(({ route }) => route === "POST /v1/survey");

      expect(created).toBeDefined();
      expect(created?.body).not.toHaveProperty("logoUrl");
    });
  });

  describe("publish() given a creator and a draft with a logo and a banner", () => {
    const WITH_IMAGES: SurveyPayload = {
      ...PAYLOAD,
      fields: {
        ...PAYLOAD.fields,
        logoUrl: "https://cdn.example.com/logo.png",
        imageUrl: "https://cdn.example.com/banner.png",
      },
    };

    it("sends a new survey without them", async () => {
      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: true,
        payload: WITH_IMAGES,
      });
      const { remote, requests } = setup();

      await remote.publish(createTestDraft());

      const created = requests.find(({ route }) => route === "POST /v1/survey");

      expect(created?.body).not.toHaveProperty("logoUrl");
      expect(created?.body).not.toHaveProperty("imageUrl");
    });

    it("updates a copy without writing the images, not even as null", async () => {
      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: true,
        payload: WITH_IMAGES,
      });
      const { remote, requests } = setup({
        "PATCH /v1/survey/api-old": createApiReply(200, {}),
        "PUT /v1/survey/api-old/status": createApiReply(200, READY_FOR_REVIEW),
      });

      await remote.publish(
        createTestDraft(),
        sentLink({
          sent: {
            ...PAYLOAD,
            fields: { ...PAYLOAD.fields, title: { pl: "Inny" } },
          },
        }),
      );

      const patched = requests.find(
        ({ route }) => route === "PATCH /v1/survey/api-old",
      );

      expect(patched?.body).not.toHaveProperty("logoUrl");
      expect(patched?.body).not.toHaveProperty("imageUrl");
    });
  });

  describe("publish() given a quiz in a language the API does not have", () => {
    it("is refused as language, and no survey is made", async () => {
      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: false,
        reason: "language",
      });
      const { remote, routesCalled } = setup();

      await expect(remote.publish(createTestDraft())).resolves.toMatchObject({
        ok: false,
        error: "language",
      });
      expect(routesCalled()).toEqual(["GET /v1/account/me"]);
    });
  });

  describe("publish() given a first send", () => {
    it("writes the copy in the API's order and asks for the review", async () => {
      const { remote, routesCalled } = setup();

      await remote.publish(createTestDraft());

      expect(routesCalled()).toEqual([
        "GET /v1/account/me",
        "POST /v1/survey",
        "GET /v1/account/me/surveys",
        "POST /v1/survey/api-1/axis",
        "POST /v1/survey/api-1/result-sections",
        "GET /v1/survey/api-1",
        "GET /v1/survey/api-1/result-sections",
        "PUT /v1/survey/api-1/status",
      ]);
    });

    it("gives the copy fresh ids and sends the references remapped", async () => {
      const { remote, requests } = setup();

      const result = await remote.publish(createTestDraft());

      expect(requests[1].body).toMatchObject({
        categories: [{ id: "new-1" }],
        orientations: [{ id: "new-2" }],
        questions: [
          {
            id: "new-4",
            categoryId: "new-1",
            possibleAnswers: [{ orientationIds: ["new-2"] }],
          },
        ],
      });
      expect(requests[3].body).toMatchObject({
        id: "new-3",
        positiveOrientations: ["new-2"],
      });
      expect(requests[4].body).toMatchObject({ axisIds: ["new-3"] });
      expect(result).toMatchObject({
        ok: true,
        value: {
          surveyId: "api-1",
          ids: { c1: "new-1", o1: "new-2", a1: "new-3" },
          questionIds: { q1: "new-4" },
          sectionIds: { m1: "section-1" },
        },
      });
    });

    it("returns a link waiting for review that remembers what was sent", async () => {
      const { remote } = setup();

      await expect(remote.publish(createTestDraft())).resolves.toMatchObject({
        ok: true,
        value: {
          draftId: createTestDraft().id,
          status: "in_review",
          isPublic: false,
          sent: PAYLOAD,
          reviewNote: undefined,
        },
      });
    });

    it("passes on the note the API answers with", async () => {
      const { remote } = setup({
        "PUT /v1/survey/api-1/status": createApiReply(200, {
          status: "READY_FOR_REVIEW",
          reviewNote: "Earlier note",
        }),
      });

      await expect(remote.publish(createTestDraft())).resolves.toMatchObject({
        ok: true,
        value: { reviewNote: "Earlier note" },
      });
    });
  });

  describe("publish() given a survey the API made that is not the person's draft", () => {
    it.each([
      ["missing from the account", [owned("other")]],
      ["approved", [owned("api-1", "PUBLISHED")]],
    ])(
      "is refused when it is %s, keeping the link without trust",
      async (_, list) => {
        const { remote, routesCalled } = setup({
          "GET /v1/account/me/surveys": createApiReply(200, list),
        });

        const result = await remote.publish(createTestDraft());

        expect(result).toMatchObject({
          ok: false,
          error: "refused",
          link: { surveyId: "api-1", sent: null },
        });
        expect(routesCalled()).not.toContain("POST /v1/survey/api-1/axis");
        expect(routesCalled()).not.toContain("PUT /v1/survey/api-1/status");
      },
    );
  });

  describe("publish() given a failing write", () => {
    it.each([
      [403, "forbidden"],
      [401, "signed-out"],
      [500, "unreachable"],
      [400, "refused"],
    ])(
      "names a %i on the new survey as %s, with no link",
      async (status, error) => {
        const { remote } = setup({ "POST /v1/survey": createApiReply(status) });

        await expect(remote.publish(createTestDraft())).resolves.toEqual({
          ok: false,
          error,
          link: undefined,
        });
      },
    );

    it("keeps the survey of a send that broke off, without trust", async () => {
      const { remote } = setup({
        "POST /v1/survey/api-1/axis": createApiReply(500),
      });

      await expect(remote.publish(createTestDraft())).resolves.toMatchObject({
        ok: false,
        error: "unreachable",
        link: { surveyId: "api-1", sent: null },
      });
    });
  });

  describe("publish() given a status change that fails", () => {
    it.each([
      [401, "signed-out"],
      [403, "forbidden"],
      [404, "refused"],
      [409, "not-draft"],
      [500, "unreachable"],
    ])("names a %i as %s and keeps the whole copy", async (status, error) => {
      const { remote } = setup({
        "PUT /v1/survey/api-1/status": createApiReply(status),
      });

      await expect(remote.publish(createTestDraft())).resolves.toMatchObject({
        ok: false,
        error,
        link: { surveyId: "api-1", sent: PAYLOAD, status: "draft" },
      });
    });
  });

  describe("publish() given a copy that is a draft on the API", () => {
    const routes = {
      "PUT /v1/survey/api-old/status": createApiReply(200, READY_FOR_REVIEW),
    };

    it("changes only what differs and makes no new survey", async () => {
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
      };
      vi.mocked(toSurveyPayload).mockReturnValue({ ok: true, payload: next });
      const { remote, routesCalled } = setup({
        ...routes,
        "PUT /v1/survey/api-old/questions/old-q1": createApiReply(200, {}),
      });

      const result = await remote.publish(createTestDraft(), sentLink());

      expect(routesCalled()).toEqual([
        "GET /v1/account/me",
        "PUT /v1/survey/api-old/questions/old-q1",
        "GET /v1/survey/api-old",
        "GET /v1/survey/api-old/result-sections",
        "PUT /v1/survey/api-old/status",
      ]);
      expect(result).toMatchObject({
        ok: true,
        value: {
          surveyId: "api-old",
          status: "in_review",
          questionIds: { q1: "new-1" },
          sent: next,
        },
      });
    });

    it("writes nothing and asks for the review again when nothing changed", async () => {
      const { remote, routesCalled } = setup(routes);

      await remote.publish(createTestDraft(), sentLink());

      expect(routesCalled()).toEqual([
        "GET /v1/account/me",
        "GET /v1/survey/api-old",
        "GET /v1/survey/api-old/result-sections",
        "PUT /v1/survey/api-old/status",
      ]);
    });

    it("updates a copy sent back for fixes in place, and asks for READY_FOR_REVIEW", async () => {
      const { remote, requests } = setup(routes);

      const result = await remote.publish(
        createTestDraft(),
        sentLink({ status: "back_for_fixes", reviewNote: "Pytanie 4." }),
      );

      expect(requests.map(({ route }) => route)).not.toContain(
        "POST /v1/survey",
      );
      expect(requests.at(-1)).toEqual({
        route: "PUT /v1/survey/api-old/status",
        body: { status: "READY_FOR_REVIEW" },
      });
      expect(result).toMatchObject({
        ok: true,
        value: { surveyId: "api-old", status: "in_review" },
      });
    });
  });

  describe("publish() given an API that returns the answers in another order", () => {
    const custom = (text: string) => ({
      text: { pl: text },
      type: "CUSTOM" as const,
      weight: 1,
      orientationIds: ["o1"],
    });
    const TWO_ANSWERS: SurveyPayload = {
      ...PAYLOAD,
      questions: [
        {
          ...PAYLOAD.questions[0],
          request: {
            ...PAYLOAD.questions[0].request,
            possibleAnswers: [custom("Tak"), custom("Nie")],
          },
        },
      ],
    };
    const REORDERED = {
      "GET /v1/survey/api-old": createApiReply(200, {
        status: "DRAFT",
        questions: [
          {
            id: "old-q1",
            possibleAnswers: ["Nie", "Tak"].map((text) => ({
              id: text,
              text,
              type: "CUSTOM",
            })),
          },
        ],
      }),
      "GET /v1/survey/api-old/result-sections": createApiReply(200, []),
      "PUT /v1/survey/api-old/status": createApiReply(200, READY_FOR_REVIEW),
    };

    beforeEach(() => {
      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: true,
        payload: TWO_ANSWERS,
      });
    });

    it("writes the question of an unchanged copy over before the review", async () => {
      const { remote, routesCalled } = setup({
        ...REORDERED,
        "PUT /v1/survey/api-old/questions/old-q1": createApiReply(200, {}),
      });

      const result = await remote.publish(
        createTestDraft(),
        sentLink({ sent: TWO_ANSWERS }),
      );

      expect(routesCalled().filter((route) => route.startsWith("PUT"))).toEqual(
        [
          "PUT /v1/survey/api-old/questions/old-q1",
          "PUT /v1/survey/api-old/status",
        ],
      );
      expect(result).toMatchObject({
        ok: true,
        value: { status: "in_review", questionIds: { q1: "new-1" } },
      });
    });

    it("does not ask for the review when that write is refused", async () => {
      const { remote, routesCalled } = setup({
        ...REORDERED,
        "PUT /v1/survey/api-old/questions/old-q1": createApiReply(500),
      });

      const result = await remote.publish(
        createTestDraft(),
        sentLink({ sent: TWO_ANSWERS }),
      );

      expect(routesCalled()).not.toContain("PUT /v1/survey/api-old/status");
      expect(result).toMatchObject({
        ok: false,
        link: { surveyId: "api-old", attempt: TWO_ANSWERS },
      });
    });
  });

  describe("publish() given changed orientations and categories", () => {
    it("changes them in the copy and makes no new survey", async () => {
      const next: SurveyPayload = {
        ...PAYLOAD,
        categories: [{ ...PAYLOAD.categories[0], weight: 2 }],
        orientations: [{ ...PAYLOAD.orientations[0], color: "#000000" }],
      };
      vi.mocked(toSurveyPayload).mockReturnValue({ ok: true, payload: next });
      const { remote, requests } = setup({
        "PUT /v1/survey/api-old/categories/old-c1": createApiReply(200, {}),
        "PUT /v1/survey/api-old/orientations/old-o1": createApiReply(200, {}),
        "PUT /v1/survey/api-old/status": createApiReply(200, READY_FOR_REVIEW),
      });

      const result = await remote.publish(createTestDraft(), sentLink());

      expect(requests.slice(1)).toEqual([
        {
          route: "PUT /v1/survey/api-old/categories/old-c1",
          body: { name: { pl: "Kategoria" }, weight: 2, isHidden: false },
        },
        {
          route: "PUT /v1/survey/api-old/orientations/old-o1",
          body: expect.objectContaining({ color: "#000000" }),
        },
        { route: "GET /v1/survey/api-old", body: undefined },
        { route: "GET /v1/survey/api-old/result-sections", body: undefined },
        {
          route: "PUT /v1/survey/api-old/status",
          body: { status: "READY_FOR_REVIEW" },
        },
      ]);
      expect(result).toMatchObject({
        ok: true,
        value: { surveyId: "api-old", orphanedSurveyIds: [], sent: next },
      });
    });
  });

  describe("publish() given a removed orientation the API still uses", () => {
    it("is in-use, and the copy is read back before the next write", async () => {
      const next: SurveyPayload = { ...PAYLOAD, orientations: [] };
      vi.mocked(toSurveyPayload).mockReturnValue({ ok: true, payload: next });
      const { remote } = setup({
        "DELETE /v1/survey/api-old/orientations/old-o1": createApiReply(409, {
          statusCode: 409,
          message: "Orientation is still used by questions or axes.",
          context: { questionIds: ["old-q1"], axisIds: [] },
        }),
        ...oldCopyRoutes("Tytuł"),
      });

      await expect(
        remote.publish(createTestDraft(), sentLink()),
      ).resolves.toMatchObject({
        ok: false,
        error: "in-use",
        link: {
          surveyId: "api-old",
          sent: PAYLOAD,
          attempt: next,
          fingerprint: expect.any(String),
        },
      });
    });
  });

  describe("publish() given changed languages", () => {
    it("makes a new survey and keeps the old one as orphaned", async () => {
      const next: SurveyPayload = {
        ...PAYLOAD,
        fields: { ...PAYLOAD.fields, supportedLanguages: ["pl", "en"] },
      };
      vi.mocked(toSurveyPayload).mockReturnValue({ ok: true, payload: next });
      const { remote, routesCalled } = setup();

      const result = await remote.publish(
        createTestDraft(),
        sentLink({ orphanedSurveyIds: ["older"] }),
      );

      expect(routesCalled()).toContain("POST /v1/survey");
      expect(result).toMatchObject({
        ok: true,
        value: {
          surveyId: "api-1",
          orphanedSurveyIds: ["older", "api-old"],
        },
      });
    });
  });

  describe("publish() given a link that cannot be updated", () => {
    it.each([
      ["a send that broke off", sentLink({ sent: null })],
      ["a copy that waits for review", sentLink({ status: "in_review" })],
      ["a published copy", sentLink({ status: "approved" })],
      ["a rejected copy", sentLink({ status: "rejected" })],
      ["a removed copy", sentLink({ status: "removed" })],
    ])("makes a new survey for %s", async (_, link) => {
      const { remote, routesCalled } = setup();

      const result = await remote.publish(createTestDraft(), link);

      expect(routesCalled()).toContain("POST /v1/survey");
      expect(result).toMatchObject({
        ok: true,
        value: { orphanedSurveyIds: ["api-old"] },
      });
    });

    it("keeps the old survey in the link of a failed new send", async () => {
      const { remote } = setup({ "POST /v1/survey": createApiReply(500) });

      await expect(
        remote.publish(createTestDraft(), sentLink({ sent: null })),
      ).resolves.toMatchObject({
        ok: false,
        error: "unreachable",
        link: { surveyId: "api-old", sent: null },
      });
    });
  });

  describe("withdraw()", () => {
    it("takes the copy back to a draft", async () => {
      const { remote, requests } = setup({
        "PUT /v1/survey/api-old/status": createApiReply(200, {
          status: "DRAFT",
          reviewNote: null,
        }),
      });

      const result = await remote.withdraw(sentLink({ status: "in_review" }));

      expect(requests).toEqual([
        { route: "PUT /v1/survey/api-old/status", body: { status: "DRAFT" } },
      ]);
      expect(result).toMatchObject({
        ok: true,
        value: { surveyId: "api-old", status: "draft", reviewNote: undefined },
      });
    });

    it("passes on the note the API answers with", async () => {
      const { remote } = setup({
        "PUT /v1/survey/api-old/status": createApiReply(200, {
          status: "DRAFT",
          reviewNote: "Note",
        }),
      });

      await expect(
        remote.withdraw(sentLink({ status: "in_review" })),
      ).resolves.toMatchObject({ ok: true, value: { reviewNote: "Note" } });
    });

    it("is not-draft when the API says the copy cannot go back", async () => {
      const { remote } = setup({
        "PUT /v1/survey/api-old/status": createApiReply(409),
      });

      await expect(remote.withdraw(sentLink())).resolves.toEqual({
        ok: false,
        error: "not-draft",
        link: undefined,
      });
    });

    it.each([404, 500])(
      "is refused when the API answers %i",
      async (status) => {
        const { remote } = setup({
          "PUT /v1/survey/api-old/status": createApiReply(status),
        });

        await expect(remote.withdraw(sentLink())).resolves.toMatchObject({
          ok: false,
          error: "refused",
        });
      },
    );

    it("is unreachable when the API cannot be reached", async () => {
      const { remote } = setup({
        "PUT /v1/survey/api-old/status": createApiError("ERR_NETWORK"),
      });

      await expect(remote.withdraw(sentLink())).resolves.toMatchObject({
        ok: false,
        error: "unreachable",
      });
    });
  });

  describe("remove()", () => {
    it.each([
      ["deletes the copy", 204],
      ["counts a copy that is gone as deleted", 404],
    ])("%s", async (_, status) => {
      const { remote, routesCalled } = setup({
        "DELETE /v1/survey/api-old": createApiReply(status),
      });

      await expect(remote.remove(sentLink())).resolves.toEqual({
        ok: true,
        value: undefined,
      });
      expect(routesCalled()).toEqual(["DELETE /v1/survey/api-old"]);
    });

    it.each([
      [401, "signed-out"],
      [403, "forbidden"],
      [409, "not-draft"],
      [429, "refused"],
      [500, "refused"],
    ])("answers %i as %s", async (status, error) => {
      const { remote } = setup({
        "DELETE /v1/survey/api-old": createApiReply(status),
      });

      await expect(remote.remove(sentLink())).resolves.toMatchObject({
        ok: false,
        error,
      });
    });

    it("is unreachable when no answer comes", async () => {
      const { remote } = setup({
        "DELETE /v1/survey/api-old": createApiError("ERR_NETWORK"),
      });

      await expect(remote.remove(sentLink())).resolves.toMatchObject({
        ok: false,
        error: "unreachable",
      });
    });
  });

  describe("statuses()", () => {
    it("reads the status of each quiz of the account", async () => {
      const { remote } = setup({
        "GET /v1/account/me/surveys": createApiReply(200, [
          owned("a", "DRAFT", { reviewNote: "  Fix it  " }),
          owned("b", "READY_FOR_REVIEW", { reviewNote: "   " }),
          owned("c", "PUBLISHED", { isPublic: true }),
          owned("d", "BACK_FOR_FIXES", { reviewNote: "Pytanie 4." }),
          owned("e", "NEWER_VERSION_PUBLISHED", { isPublic: true }),
          owned("f", "REJECTED", { reviewNote: "Obraża." }),
          owned("g", "REMOVED", { reviewNote: "Agituje." }),
        ]),
      });

      await expect(remote.statuses(["a"])).resolves.toEqual({
        ok: true,
        value: [
          {
            surveyId: "a",
            status: "draft",
            isPublic: false,
            reviewNote: "Fix it",
          },
          {
            surveyId: "b",
            status: "in_review",
            isPublic: false,
            reviewNote: undefined,
          },
          {
            surveyId: "c",
            status: "approved",
            isPublic: true,
            reviewNote: undefined,
          },
          {
            surveyId: "d",
            status: "back_for_fixes",
            isPublic: false,
            reviewNote: "Pytanie 4.",
          },
          {
            surveyId: "e",
            status: "replaced",
            isPublic: true,
            reviewNote: undefined,
          },
          {
            surveyId: "f",
            status: "rejected",
            isPublic: false,
            reviewNote: "Obraża.",
          },
          {
            surveyId: "g",
            status: "removed",
            isPublic: false,
            reviewNote: "Agituje.",
          },
        ],
      });
    });

    it("is signed-out without a session", async () => {
      const { remote } = setup({
        "GET /v1/account/me/surveys": createApiReply(401),
      });

      await expect(remote.statuses(["a"])).resolves.toEqual({
        ok: false,
        error: "signed-out",
        link: undefined,
      });
    });

    it("is signed-out when the session cannot be read as signed in", async () => {
      const { remote, routesCalled } = setup({
        "GET /v1/account/me": createApiReply(401),
      });

      await expect(remote.statuses(["a"])).resolves.toMatchObject({
        ok: false,
        error: "signed-out",
      });
      expect(routesCalled()).toEqual(["GET /v1/account/me"]);
    });

    it("is unreachable when the API cannot be reached", async () => {
      const { remote } = setup({
        "GET /v1/account/me/surveys": createApiError("ERR_NETWORK"),
      });

      await expect(remote.statuses(["a"])).resolves.toMatchObject({
        ok: false,
        error: "unreachable",
      });
    });
  });

  describe("statuses() given an admin session", () => {
    const admin = {
      "GET /v1/account/me": createApiReply(200, {
        ...ACCOUNT,
        roles: ["CREATOR", "ADMIN"],
      }),
    };
    const review = (id: string, status: string, reviewNote: string | null) =>
      createApiReply(200, {
        ...owned(id, status, { reviewNote }),
        type: "COMMUNITY",
        tags: [],
        ownerAccountId: null,
        previousVersionId: null,
      });

    it("reads each copy by its id, the ones with no owner too", async () => {
      const { remote, routesCalled } = setup({
        ...admin,
        "GET /v1/survey/a/review": review("a", "READY_FOR_REVIEW", null),
        "GET /v1/survey/b/review": review("b", "BACK_FOR_FIXES", "Popraw."),
        "GET /v1/survey/gone/review": createApiReply(404),
      });

      await expect(remote.statuses(["a", "b", "gone"])).resolves.toEqual({
        ok: true,
        value: [
          {
            surveyId: "a",
            status: "in_review",
            isPublic: false,
            reviewNote: undefined,
          },
          {
            surveyId: "b",
            status: "back_for_fixes",
            isPublic: false,
            reviewNote: "Popraw.",
          },
        ],
      });
      expect(routesCalled()).not.toContain("GET /v1/account/me/surveys");
    });

    it("is signed-out when the session ended", async () => {
      const { remote } = setup({
        ...admin,
        "GET /v1/survey/a/review": createApiReply(401),
      });

      await expect(remote.statuses(["a"])).resolves.toMatchObject({
        ok: false,
        error: "signed-out",
      });
    });

    it("is unreachable when a copy cannot be read", async () => {
      const { remote } = setup({
        ...admin,
        "GET /v1/survey/a/review": createApiError("ERR_NETWORK"),
      });

      await expect(remote.statuses(["a"])).resolves.toMatchObject({
        ok: false,
        error: "unreachable",
      });
    });
  });

  describe("versionTarget()", () => {
    const reviewOf = (ownerAccountId: string | null) =>
      createApiReply(200, {
        ...owned("live", "PUBLISHED"),
        type: "COMMUNITY",
        tags: [],
        ownerAccountId,
        previousVersionId: null,
      });

    it("is the published quiz an admin session can take", async () => {
      const { remote } = setup({
        "GET /v1/account/me": createApiReply(200, {
          ...ACCOUNT,
          roles: ["ADMIN"],
        }),
        "GET /v1/survey/live/review": reviewOf(null),
      });

      await expect(remote.versionTarget("live")).resolves.toEqual({
        surveyId: "live",
        needsOwner: true,
        publishes: false,
      });
    });

    it.each([
      ["a creator", createApiReply(200, ACCOUNT)],
      ["no session", createApiReply(401)],
      ["an API that cannot be reached", createApiError("ERR_NETWORK")],
    ])("is nothing for %s", async (_, reply) => {
      const { remote } = setup({
        "GET /v1/account/me": reply,
        "GET /v1/survey/live/review": reviewOf(null),
      });

      await expect(remote.versionTarget("live")).resolves.toBeUndefined();
    });
  });

  describe("publishVersion()", () => {
    it.each([
      ["no session", createApiReply(401), "signed-out"],
      ["a creator", createApiReply(200, ACCOUNT), "forbidden"],
    ])("refuses %s before any write", async (_, reply, error) => {
      const { remote, routesCalled } = setup({ "GET /v1/account/me": reply });

      await expect(
        remote.publishVersion(createTestDraft(), "live", "Powód"),
      ).resolves.toEqual({ ok: false, error });
      expect(routesCalled()).toEqual(["GET /v1/account/me"]);
    });

    it("asks an admin session's quiz first, and stops when it changed", async () => {
      const { remote, routesCalled } = setup({
        "GET /v1/account/me": createApiReply(200, {
          ...ACCOUNT,
          roles: ["ADMIN"],
        }),
        "GET /v1/survey/live/review": createApiReply(404),
      });

      await expect(
        remote.publishVersion(createTestDraft(), "live", "Powód"),
      ).resolves.toEqual({ ok: false, error: "source-changed" });
      expect(routesCalled()).toEqual([
        "GET /v1/account/me",
        "GET /v1/survey/live/review",
      ]);
    });
  });

  describe("publish() given a quiz the API finds incomplete", () => {
    it("keeps the written copy and gives the API's problems", async () => {
      const problems = [{ code: "one_category", path: "categories" }];
      const { remote } = setup({
        "PUT /v1/survey/api-1/status": createApiReply(422, {
          message: "Survey is not ready for review.",
          context: { problems },
        }),
      });

      await expect(remote.publish(createTestDraft())).resolves.toMatchObject({
        ok: false,
        error: "not-ready",
        problems,
        link: { surveyId: "api-1", sent: PAYLOAD },
      });
    });
  });

  describe("save()", () => {
    const COPY = { id: "api-1", status: "DRAFT", title: "Tytuł" };
    const withCopy = {
      "GET /v1/survey/api-1": createApiReply(200, COPY),
      "GET /v1/survey/api-1/result-sections": createApiReply(200, []),
    };

    it("writes a first copy without asking for the review, and remembers what the account holds", async () => {
      const { remote, routesCalled } = setup(withCopy);

      const result = await remote.save(createTestDraft());

      expect(routesCalled()).not.toContain("PUT /v1/survey/api-1/status");
      expect(routesCalled().slice(-2)).toEqual([
        "GET /v1/survey/api-1",
        "GET /v1/survey/api-1/result-sections",
      ]);
      expect(result).toMatchObject({
        ok: true,
        value: {
          surveyId: "api-1",
          status: "draft",
          sent: PAYLOAD,
          fingerprint: expect.any(String),
        },
      });
    });

    it("updates the copy in place with what changed", async () => {
      const next: SurveyPayload = {
        ...PAYLOAD,
        categories: [{ ...PAYLOAD.categories[0], weight: 3 }],
      };
      vi.mocked(toSurveyPayload).mockReturnValue({ ok: true, payload: next });
      const { remote, routesCalled } = setup({
        "PUT /v1/survey/api-old/categories/old-c1": createApiReply(200, {}),
      });

      const result = await remote.save(createTestDraft(), sentLink());

      expect(routesCalled()).toEqual([
        "GET /v1/account/me",
        "PUT /v1/survey/api-old/categories/old-c1",
        "GET /v1/survey/api-old",
        "GET /v1/survey/api-old/result-sections",
      ]);
      expect(result).toMatchObject({
        ok: true,
        value: { surveyId: "api-old", sent: next },
      });
      expect(result.ok && result.value.fingerprint).toBeUndefined();
    });

    it("writes and reads nothing when the account has the draft already", async () => {
      const { remote, routesCalled } = setup();
      const link = sentLink({ fingerprint: "f1" });

      await expect(remote.save(createTestDraft(), link)).resolves.toEqual({
        ok: true,
        value: { ...link, accountId: "account-1", isPartial: false },
      });
      expect(routesCalled()).toEqual(["GET /v1/account/me"]);
    });

    it("remembers that the copy leaves out a question without a text, until a write has it whole", async () => {
      const unfinished: SurveyPayload = {
        ...PAYLOAD,
        questions: [
          ...PAYLOAD.questions,
          {
            draftId: "q2",
            request: { ...PAYLOAD.questions[0].request, text: { pl: "" } },
          },
        ],
      };
      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: true,
        payload: unfinished,
      });
      const { remote } = setup();

      const partial = await remote.save(createTestDraft(), sentLink());

      expect(partial).toMatchObject({
        ok: true,
        value: { sent: PAYLOAD, isPartial: true },
      });

      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: true,
        payload: PAYLOAD,
      });

      await expect(
        remote.save(createTestDraft(), partial.ok ? partial.value : undefined),
      ).resolves.toMatchObject({ ok: true, value: { isPartial: false } });
    });

    it("writes nothing of a copy another account wrote", async () => {
      const { remote, routesCalled } = setup();

      await expect(
        remote.save(
          createTestDraft(),
          sentLink({ accountId: "account-2", sent: null }),
        ),
      ).resolves.toEqual({ ok: false, error: "forbidden", link: undefined });
      expect(routesCalled()).toEqual(["GET /v1/account/me"]);
    });

    it("keeps nothing of a draft without a title while the account has no copy", async () => {
      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: true,
        payload: {
          ...PAYLOAD,
          fields: { ...PAYLOAD.fields, title: { pl: "" } },
        },
      });
      const { remote, routesCalled } = setup();

      await expect(remote.save(createTestDraft())).resolves.toMatchObject({
        ok: false,
        error: "untitled",
      });
      expect(routesCalled()).toEqual(["GET /v1/account/me"]);
    });

    it("keeps the title the account has when the draft's is cleared", async () => {
      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: true,
        payload: {
          ...PAYLOAD,
          fields: {
            ...PAYLOAD.fields,
            title: { pl: "" },
            description: { pl: "" },
            averageFinishTime: 5,
          },
        },
      });
      const { remote, requests } = setup({
        "PATCH /v1/survey/api-old": createApiReply(200, {}),
      });

      await remote.save(createTestDraft(), sentLink());

      expect(
        requests.find(({ route }) => route === "PATCH /v1/survey/api-old")
          ?.body,
      ).toMatchObject({
        title: PAYLOAD.fields.title,
        description: PAYLOAD.fields.description,
        averageFinishTime: 5,
      });
    });

    it.each([
      ["cannot be reached", createApiError("ERR_NETWORK")],
      ["breaks", createApiReply(500)],
    ])(
      "is unreachable, not signed-out, while the session's API %s",
      async (_, reply) => {
        const { remote } = setup({ "GET /v1/account/me": reply });

        await expect(remote.save(createTestDraft())).resolves.toMatchObject({
          ok: false,
          error: "unreachable",
        });
      },
    );

    it("is signed-out without a session", async () => {
      const { remote } = setup({ "GET /v1/account/me": createApiReply(401) });

      await expect(remote.save(createTestDraft())).resolves.toMatchObject({
        ok: false,
        error: "signed-out",
      });
    });

    it("gives what is left of a write that broke off", async () => {
      const { remote } = setup({
        "POST /v1/survey/api-1/axis": createApiError("ERR_NETWORK"),
      });

      await expect(remote.save(createTestDraft())).resolves.toMatchObject({
        ok: false,
        error: "unreachable",
        link: { surveyId: "api-1", sent: null, accountId: "account-1" },
      });
    });
  });

  describe("save() given an admin", () => {
    const admin = {
      "GET /v1/account/me": createApiReply(200, {
        ...ACCOUNT,
        roles: ["CREATOR", "ADMIN"],
      }),
    };
    const review = (id: string, ownerAccountId: string | null) =>
      createApiReply(200, {
        ...owned(id),
        type: "COMMUNITY",
        tags: [],
        ownerAccountId,
        previousVersionId: null,
      });
    const withApiSource = (ref = "live"): QuizDraft => ({
      ...createTestDraft(),
      source: { kind: "api", ref, importedAt: "2026-12-13" },
    });
    const CHANGED: SurveyPayload = {
      ...PAYLOAD,
      fields: { ...PAYLOAD.fields, title: { pl: "Nowy" } },
    };
    const inOtherLanguages: SurveyPayload = {
      ...PAYLOAD,
      fields: { ...PAYLOAD.fields, supportedLanguages: ["pl", "en"] },
    };
    const onlyWrites = (routes: string[]) =>
      routes.filter((route) => !route.startsWith("GET "));

    it("writes a new draft as the admin's own survey, without asking for the review", async () => {
      const { remote, routesCalled } = setup({
        ...admin,
        "GET /v1/survey/api-1/review": review("api-1", null),
      });

      await expect(remote.save(createTestDraft())).resolves.toMatchObject({
        ok: true,
        value: { surveyId: "api-1", status: "draft" },
      });
      expect(onlyWrites(routesCalled())).toEqual([
        "POST /v1/survey",
        "PUT /v1/survey/api-1/owner",
        "POST /v1/survey/api-1/axis",
        "POST /v1/survey/api-1/result-sections",
      ]);
    });

    it("writes nothing of a draft opened from a published quiz", async () => {
      const { remote, routesCalled } = setup(admin);

      await expect(remote.save(withApiSource())).resolves.toMatchObject({
        ok: false,
        error: "forbidden",
      });
      expect(routesCalled()).toEqual(["GET /v1/account/me"]);
    });

    it("writes nothing of an imported file that is a version of a published quiz", async () => {
      const { remote, routesCalled } = setup(admin);
      const local = createMemoryDraftStore();
      const imported = await importDraftFile(
        JSON.stringify(withApiSource()),
        local,
        { fileName: "quiz.json" },
      );

      if (!imported.ok) throw new Error("not imported");

      expect(imported.draft.source).toMatchObject({ kind: "api", ref: "live" });
      await expect(remote.save(imported.draft)).resolves.toMatchObject({
        ok: false,
        error: "forbidden",
      });
      expect(routesCalled()).toEqual(["GET /v1/account/me"]);
    });

    it.each([
      ["made here", createTestDraft()],
      ["opened from the account", withApiSource("api-old")],
    ])("updates the admin's own copy in place, %s", async (_, draft) => {
      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: true,
        payload: CHANGED,
      });
      const { remote, routesCalled } = setup({
        ...admin,
        "GET /v1/survey/api-old/review": review("api-old", "account-1"),
        "PATCH /v1/survey/api-old": createApiReply(200, {}),
      });

      await expect(remote.save(draft, sentLink())).resolves.toMatchObject({
        ok: true,
        value: { surveyId: "api-old" },
      });
      expect(onlyWrites(routesCalled())).toEqual(["PATCH /v1/survey/api-old"]);
    });

    it.each([
      ["another account owns", "account-2"],
      ["nobody owns", null],
    ])("writes nothing to a copy %s", async (_, owner) => {
      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: true,
        payload: CHANGED,
      });
      const { remote, routesCalled } = setup({
        ...admin,
        "GET /v1/survey/api-old/review": review("api-old", owner),
      });

      await expect(
        remote.save(createTestDraft(), sentLink()),
      ).resolves.toMatchObject({ ok: false, error: "forbidden" });
      expect(onlyWrites(routesCalled())).toEqual([]);
    });

    it("writes nothing of a draft another account keeps", async () => {
      const { remote, routesCalled } = setup(admin);

      await expect(
        remote.save(createTestDraft(), sentLink({ accountId: "account-2" })),
      ).resolves.toMatchObject({ ok: false, error: "forbidden" });
      expect(routesCalled()).toEqual(["GET /v1/account/me"]);
    });

    it.each([
      ["has other languages now", inOtherLanguages, sentLink()],
      ["was rejected", PAYLOAD, sentLink({ status: "rejected" })],
    ])(
      "makes no second survey of a quiz read from the API whose copy %s",
      async (_, payload, link) => {
        vi.mocked(toSurveyPayload).mockReturnValue({ ok: true, payload });
        const { remote, routesCalled } = setup({
          ...admin,
          "GET /v1/survey/api-old/review": review("api-old", "account-1"),
        });

        await expect(
          remote.save(withApiSource("api-old"), link),
        ).resolves.toMatchObject({ ok: false, error: "forbidden" });
        expect(onlyWrites(routesCalled())).toEqual([]);
      },
    );
  });

  describe("publish() given a copy with an account", () => {
    it("writes nothing when another creator's account wrote it", async () => {
      const { remote, routesCalled } = setup();

      await expect(
        remote.publish(createTestDraft(), sentLink({ accountId: "account-2" })),
      ).resolves.toEqual({ ok: false, error: "forbidden", link: undefined });
      expect(routesCalled()).toEqual(["GET /v1/account/me"]);
    });

    it("sends it from an admin's session and keeps it the creator's", async () => {
      const { remote, routesCalled } = setup({
        "GET /v1/account/me": createApiReply(200, {
          ...ACCOUNT,
          roles: ["CREATOR", "ADMIN"],
        }),
        "PUT /v1/survey/api-old/status": createApiReply(200, READY_FOR_REVIEW),
      });

      await expect(
        remote.publish(createTestDraft(), sentLink({ accountId: "account-2" })),
      ).resolves.toMatchObject({
        ok: true,
        value: { surveyId: "api-old", accountId: "account-2" },
      });
      expect(routesCalled()).not.toContain("PUT /v1/survey/api-old/owner");
    });
  });

  describe("publish() given a page left in the middle of a first send", () => {
    it("tells of the new survey at once, and the next send goes on with it", async () => {
      vi.mocked(toSurveyPayload).mockReturnValue({
        ok: true,
        payload: PAYLOAD,
      });
      const left = setup({
        "POST /v1/survey/api-1/axis": () => new Promise(() => undefined),
      });
      const onProgress = vi.fn<(link: PublicationLink) => void>();

      void left.remote.publish(createTestDraft(), undefined, onProgress);
      await vi.waitFor(() =>
        expect(left.routesCalled()).toContain("POST /v1/survey/api-1/axis"),
      );

      const [link] = onProgress.mock.calls[0];

      expect(link).toMatchObject({
        surveyId: "api-1",
        accountId: "account-1",
        sent: null,
        attempt: PAYLOAD,
      });

      // The copy read back holds the survey without its axis and section.
      const held = remapIds(
        { ...PAYLOAD, axes: [], sections: [] },
        { ...link.ids, ...link.questionIds },
      );
      const { remote, routesCalled } = setup(
        {
          "GET /v1/survey/api-1": createApiReply(200, { status: "DRAFT" }),
          "GET /v1/survey/api-1/result-sections": createApiReply(200, []),
        },
        async () => readBareCopy(link.ids, link.questionIds),
      );
      vi.mocked(toSurveyPayload)
        .mockReturnValueOnce({ ok: true, payload: PAYLOAD })
        .mockReturnValueOnce({ ok: true, payload: held });

      await expect(
        remote.publish(createTestDraft(), link),
      ).resolves.toMatchObject({
        ok: true,
        value: { surveyId: "api-1", sent: PAYLOAD, orphanedSurveyIds: [] },
      });
      expect(
        routesCalled().filter((route) => !route.startsWith("GET ")),
      ).toEqual([
        "POST /v1/survey/api-1/axis",
        "POST /v1/survey/api-1/result-sections",
        "PUT /v1/survey/api-1/status",
      ]);
    });
  });

  describe("save() given an update that broke off", () => {
    const next: SurveyPayload = {
      ...PAYLOAD,
      fields: { ...PAYLOAD.fields, title: { pl: "Nowy tytuł" } },
    };
    // The payload the link was sent with, under the API's ids, and the copy
    // that holds it.
    const HELD = remapIds(PAYLOAD, {
      ...sentLink().ids,
      ...sentLink().questionIds,
      ...sentLink().sectionIds,
    });
    const read = vi.fn(async () => readOldCopy("Tytuł"));

    const breakOff = async () => {
      vi.mocked(toSurveyPayload).mockReturnValue({ ok: true, payload: next });
      const { remote } = setup({
        "PATCH /v1/survey/api-old": createApiReply(500),
        ...oldCopyRoutes("Tytuł"),
      });
      const broken = await remote.save(createTestDraft(), sentLink());

      if (broken.ok) throw new Error("The write went through");

      return broken;
    };

    it("keeps the copy, with what was being written", async () => {
      await expect(breakOff()).resolves.toMatchObject({
        error: "unreachable",
        link: { surveyId: "api-old", sent: PAYLOAD, attempt: next },
      });
    });

    it("brings the same survey up to date with the next write", async () => {
      const { link } = await breakOff();
      const { remote, routesCalled } = setup(
        {
          "PATCH /v1/survey/api-old": createApiReply(200, {}),
          ...oldCopyRoutes("Tytuł"),
        },
        read,
      );
      vi.mocked(toSurveyPayload)
        .mockReturnValueOnce({ ok: true, payload: next })
        .mockReturnValueOnce({ ok: true, payload: HELD });

      const saved = await remote.save(createTestDraft(), link);

      expect(saved).toMatchObject({
        ok: true,
        value: { ...sentLink(), sent: next },
      });
      expect(saved.ok && saved.value.attempt).toBeUndefined();
      expect(
        routesCalled().filter((route) => !route.startsWith("GET ")),
      ).toEqual(["PATCH /v1/survey/api-old"]);
    });

    it("makes a new survey when the copy was deleted since", async () => {
      const { link } = await breakOff();
      const { remote, routesCalled } = setup();
      vi.mocked(toSurveyPayload).mockReturnValue({ ok: true, payload: next });

      const saved = await remote.save(createTestDraft(), link);

      expect(saved).toMatchObject({
        ok: true,
        value: {
          surveyId: "api-1",
          sent: next,
          orphanedSurveyIds: ["api-old"],
        },
      });
      expect(saved.ok && saved.value.attempt).toBeUndefined();
      expect(routesCalled()).toContain("POST /v1/survey");
    });

    it("tries the same copy again after a failure that is not its deletion", async () => {
      const { link } = await breakOff();
      const { remote, routesCalled } = setup({
        ...oldCopyRoutes("Tytuł"),
        "GET /v1/survey/api-old": createApiReply(503),
      });

      const saved = await remote.save(createTestDraft(), link);

      expect(saved).toEqual({ ok: false, error: "unreachable" });
      expect(routesCalled()).not.toContain("POST /v1/survey");
    });

    it("writes nothing over a copy another device changed since", async () => {
      const { link } = await breakOff();
      const { remote, routesCalled } = setup(
        oldCopyRoutes("Z innego urządzenia"),
        read,
      );
      vi.mocked(toSurveyPayload)
        .mockReturnValueOnce({ ok: true, payload: next })
        .mockReturnValueOnce({ ok: true, payload: HELD });

      await expect(remote.save(createTestDraft(), link)).resolves.toMatchObject(
        { ok: false, error: "moved-on" },
      );
      expect(routesCalled().every((route) => route.startsWith("GET "))).toBe(
        true,
      );
    });
  });

  describe("given a page left in the middle of an update", () => {
    const withTitle = (title: string): SurveyPayload => ({
      ...PAYLOAD,
      fields: { ...PAYLOAD.fields, title: { pl: title } },
    });

    // An account that holds the copy of `sentLink`, and a browser with the
    // draft of it under a new title. Each `open` is a page; the one that is
    // left gets no answer to a request `isLeftAt` picks.
    const setupAccount = async () => {
      const account = { title: "Tytuł", status: "DRAFT" };
      const local = createMemoryDraftStore();
      const stored = new Map<string, PublicationLink>();
      const links: PublicationLinks = {
        get: async (id) => stored.get(id),
        put: async (link) => {
          stored.set(link.draftId, link);
        },
        remove: async (id) => {
          stored.delete(id);
        },
        list: async () => [...stored.values()],
      };
      const open = (isLeftAt: (route: string) => boolean = () => false) => {
        const answer =
          (route: string, reply: (body: unknown) => unknown): AxiosAdapter =>
          (config) => {
            const data = reply(
              config.data ? JSON.parse(config.data as string) : undefined,
            );

            return isLeftAt(route)
              ? new Promise(() => undefined)
              : createApiReply(200, data)(config);
          };
        const { remote, routesCalled } = setup(
          {
            "GET /v1/account/me/surveys": answer("list", () => [
              owned("api-old", account.status),
            ]),
            "GET /v1/survey/api-old": answer("read", () => ({ ...account })),
            "GET /v1/survey/api-old/result-sections": createApiReply(200, []),
            "PATCH /v1/survey/api-old": answer("update", () => {
              account.title = "Nowy tytuł";

              return {};
            }),
            "PUT /v1/survey/api-old/status": answer("status", (body) => {
              Object.assign(account, body);

              return { status: account.status, reviewNote: null };
            }),
          },
          async () => readOldCopy(account.title),
        );

        return {
          store: createPublishingDraftStore(local, remote, links),
          remote,
          writes: () =>
            routesCalled().filter((route) => !route.startsWith("GET ")),
        };
      };

      vi.mocked(toSurveyPayload).mockImplementation(({ id }) => ({
        ok: true,
        payload:
          id === DRAFT_ID
            ? withTitle("Nowy tytuł")
            : remapIds(withTitle(account.title), {
                ...sentLink().ids,
                ...sentLink().questionIds,
                ...sentLink().sectionIds,
              }),
      }));
      await local.create(createTestDraft());
      await local.save(createTestDraft(), 0);

      const copy = await open().remote.inspect("api-old");

      await links.put(
        sentLink({
          draftId: DRAFT_ID,
          accountId: "account-1",
          syncedRevision: 0,
          fingerprint: copy?.fingerprint,
        }),
      );

      const forget = async () => {
        const link = stored.get(DRAFT_ID);

        if (link) await links.put({ ...link, fingerprint: undefined });
      };

      return { account, open, forget };
    };

    // The page is left once the copy is updated, before it is read back.
    const setupLeft = async () => {
      const { account, open } = await setupAccount();
      let isUpdated = false;
      const left = open((route) => {
        isUpdated ||= route === "update";

        return route === "read" && isUpdated;
      });

      void left.store.syncToAccount?.(DRAFT_ID);
      await vi.waitFor(() => expect(isUpdated).toBe(true));
      await new Promise((resolve) => setTimeout(resolve));

      return { account, ...open() };
    };

    it("knows the copy as its own", async () => {
      const { store, writes } = await setupLeft();

      await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("saved");
      await expect(store.readAccountSync?.(DRAFT_ID)).resolves.toBe("saved");
      expect(writes()).toEqual([]);
    });

    it("updates the copy when the update did not reach the account", async () => {
      const { account, store, writes } = await setupLeft();
      account.title = "Tytuł";

      await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("saved");
      expect(writes()).toEqual(["PATCH /v1/survey/api-old"]);
    });

    it("sends the copy again when the page was left while asking for the review", async () => {
      const { account, open } = await setupAccount();
      const left = open((route) => route === "status");

      void left.store.requestReview(DRAFT_ID, 1);
      await vi.waitFor(() => expect(account.status).toBe("READY_FOR_REVIEW"));

      const { store, writes } = open();

      await store.load(DRAFT_ID);
      await expect(store.requestReview(DRAFT_ID, 1)).resolves.toMatchObject({
        ok: true,
      });
      expect(writes()).toEqual([
        "PUT /v1/survey/api-old/status",
        "PUT /v1/survey/api-old/status",
      ]);
    });

    it("writes over a copy it has no fingerprint of", async () => {
      const { account, open, forget } = await setupAccount();
      await forget();
      const left = open((route) => route === "update");

      void left.store.syncToAccount?.(DRAFT_ID);
      await vi.waitFor(() => expect(left.writes()).toHaveLength(1));
      account.title = "Tytuł";

      await expect(open().store.syncToAccount?.(DRAFT_ID)).resolves.toBe(
        "saved",
      );
      expect(account.title).toBe("Nowy tytuł");
    });

    it.each(["DRAFT", "READY_FOR_REVIEW"])(
      "asks about a change another device made since, and writes nothing, on %s",
      async (status) => {
        const { account, store, writes } = await setupLeft();
        Object.assign(account, { title: "Z innego urządzenia", status });

        await store.load(DRAFT_ID);
        await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("conflict");
        await expect(store.requestReview(DRAFT_ID, 1)).resolves.toEqual({
          ok: false,
          error: "account-conflict",
        });
        expect(writes()).toEqual([]);
      },
    );
  });

  describe("inspect()", () => {
    it("gives the copy's status and fingerprint", async () => {
      const { remote } = setup({
        "GET /v1/survey/s1": createApiReply(200, {
          status: "READY_FOR_REVIEW",
        }),
        "GET /v1/survey/s1/result-sections": createApiReply(200, []),
      });

      await expect(remote.inspect("s1")).resolves.toEqual({
        status: "in_review",
        fingerprint: expect.any(String),
      });
    });

    it("gives nothing when the copy cannot be read", async () => {
      const { remote } = setup();

      await expect(remote.inspect("s1")).resolves.toBeUndefined();
    });
  });

  describe("read()", () => {
    const http = createAccountHttp(routeRequests({}));

    it("reads the copy back as a draft", async () => {
      const read = vi.fn(async () => ({
        status: SurveyLoadStatus.Ready,
        survey: {
          ...identityQuiz,
          defaultLanguage: "pl",
          supportedLanguages: ["pl"],
        },
      }));

      await expect(
        createSurveyApiRemote(http, undefined, read).read(identityQuiz.id),
      ).resolves.toMatchObject({ ok: true, value: { id: identityQuiz.id } });
    });

    it.each([
      [SurveyLoadStatus.NotFound, "refused"],
      [SurveyLoadStatus.Failed, "unreachable"],
    ] as const)("names a reading that is %s as %s", async (status, error) => {
      await expect(
        createSurveyApiRemote(http, undefined, async () => ({ status })).read(
          "s1",
        ),
      ).resolves.toMatchObject({ ok: false, error });
    });
  });
});
