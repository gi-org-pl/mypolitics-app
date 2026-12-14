import type { AxiosAdapter } from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { toSurveyPayload } from "@/services/draft-store/utils/api-publish/toSurveyPayload";
import { readSurveyApiFeatures } from "@/services/draft-store/utils/api-remote/readSurveyApiFeatures";
import type { PublicationLink, SurveyPayload } from "@/types/survey-publish";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { createSurveyApiRemote } from "./createSurveyApiRemote";

vi.mock("@/services/draft-store/utils/api-publish/toSurveyPayload", () => ({
  toSurveyPayload: vi.fn(),
}));

vi.mock(
  "@/services/draft-store/utils/api-remote/readSurveyApiFeatures",
  () => ({
    readSurveyApiFeatures: vi.fn(),
  }),
);

const FEATURES = { orientationTypes: true, editorKeys: false };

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
  categories: [{ id: "c1", name: { pl: "Kategoria" }, weight: 1 }],
  orientations: [
    {
      id: "o1",
      type: "IDEOLOGY",
      generalName: { pl: "Jeden" },
      description: { pl: "" },
      color: "#112233",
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
          { text: { pl: "Tak" }, weight: 1, orientationIds: ["o1"] },
        ],
      },
    },
  ],
  axes: [
    {
      id: "a1",
      name: "Oś",
      description: "",
      type: "axis",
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
  "PUT /v1/survey/api-1/status": createApiReply(200, READY_FOR_REVIEW),
});

const setup = (replaced: Record<string, AxiosAdapter> = {}) => {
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
  const remote = createSurveyApiRemote(http, () => `new-${(counter += 1)}`);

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

describe("createSurveyApiRemote()", () => {
  beforeEach(() => {
    vi.mocked(toSurveyPayload).mockReset();
    vi.mocked(toSurveyPayload).mockReturnValue({ ok: true, payload: PAYLOAD });
    vi.mocked(readSurveyApiFeatures).mockResolvedValue(FEATURES);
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

    // An admin session's new survey has no owner: the API's review read
    // finds it, the account's list does not.
    const ownerless = (status = "DRAFT") =>
      createApiReply(200, {
        ...owned("api-1", status),
        type: "COMMUNITY",
        tags: [],
        ownerAccountId: null,
        previousVersionId: null,
      });

    it("sends a draft with no copy as a new survey with no owner, with the logo and the banner", async () => {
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
        "POST /v1/survey/api-1/axis",
        "POST /v1/survey/api-1/result-sections",
        "PUT /v1/survey/api-1/status",
      ]);
      expect(
        requests.find(({ route }) => route === "POST /v1/survey")?.body,
      ).toMatchObject({ logoUrl: "https://cdn.example.com/logo.png" });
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
    it("builds the payload for what the API in use takes", async () => {
      const { remote } = setup();
      const draft = createTestDraft();

      await remote.publish(draft);

      expect(toSurveyPayload).toHaveBeenCalledWith(draft, FEATURES);
    });

    it("writes the copy in the API's order and asks for the review", async () => {
      const { remote, routesCalled } = setup();

      await remote.publish(createTestDraft());

      expect(routesCalled()).toEqual([
        "GET /v1/account/me",
        "POST /v1/survey",
        "GET /v1/account/me/surveys",
        "POST /v1/survey/api-1/axis",
        "POST /v1/survey/api-1/result-sections",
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

    it("only asks for the review again when nothing changed", async () => {
      const { remote, routesCalled } = setup(routes);

      await remote.publish(createTestDraft(), sentLink());

      expect(routesCalled()).toEqual([
        "GET /v1/account/me",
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
          body: { name: { pl: "Kategoria" }, weight: 2 },
        },
        {
          route: "PUT /v1/survey/api-old/orientations/old-o1",
          body: expect.objectContaining({ color: "#000000" }),
        },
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
    it("is in-use, and the copy is no longer trusted", async () => {
      const next: SurveyPayload = { ...PAYLOAD, orientations: [] };
      vi.mocked(toSurveyPayload).mockReturnValue({ ok: true, payload: next });
      const { remote } = setup({
        "DELETE /v1/survey/api-old/orientations/old-o1": createApiReply(409, {
          statusCode: 409,
          message: "Orientation is still used by questions or axes.",
          context: { questionIds: ["old-q1"], axisIds: [] },
        }),
      });

      await expect(
        remote.publish(createTestDraft(), sentLink()),
      ).resolves.toMatchObject({
        ok: false,
        error: "in-use",
        link: { surveyId: "api-old", sent: null },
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
      [500, "unreachable"],
    ])("answers %i as %s", async (status, error) => {
      const { remote } = setup({
        "DELETE /v1/survey/api-old": createApiReply(status),
      });

      await expect(remote.remove(sentLink())).resolves.toMatchObject({
        ok: false,
        error,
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
});
