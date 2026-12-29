import type { AxiosAdapter } from "axios";
import { describe, expect, it } from "vitest";

import { surveyToQuizDraft } from "@/services/draft-store/utils/api-import/surveyToQuizDraft";
import type { QuizDraft } from "@/types/quiz-draft";
import {
  type Survey,
  type SurveyLoadResult,
  SurveyLoadStatus,
} from "@/types/survey";
import { setCopyValue } from "@/utils/quiz-draft/operations/setCopyValue";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";

import { publishVersion } from "./publishVersion";
import { VERSION_ID, withNewIds } from "./version.fixtures";

const LIVE = identityQuiz.id;
const ADMIN = createAuthAccount({ roles: ["CREATOR", "REVIEWER", "ADMIN"] });
const NOW = new Date("2026-12-13T12:00:00.000Z");

const review = (status = "PUBLISHED", ownerAccountId: string | null = null) =>
  createApiReply(200, {
    id: LIVE,
    title: "Quiz",
    type: "OFFICIAL",
    status,
    isPublic: true,
    tags: [],
    ownerAccountId,
    previousVersionId: null,
    reviewNote: null,
    createdAt: "2026-12-13T08:00:00.000Z",
  });

// The draft an admin opened from the published quiz, with a new title.
const edited = (): QuizDraft =>
  setCopyValue(
    surveyToQuizDraft({ pl: identityQuiz }, "pl", NOW),
    { entity: "quiz" },
    "title",
    "pl",
    "Nowy tytuł",
  );

// The published quiz and its new version, as the public API reads them.
const read = async (id: string) => ({
  status: SurveyLoadStatus.Ready,
  survey: (id === LIVE ? identityQuiz : withNewIds(identityQuiz)) as Survey,
});

const readSections = async (id: string) =>
  (await read(id)).survey.resultModules;

const statusReply: AxiosAdapter = (config) =>
  createApiReply(200, {
    surveyId: VERSION_ID,
    status: JSON.parse(config.data as string).status,
    reviewNote: null,
  })(config);

const setup = (replaced: Record<string, AxiosAdapter> = {}) => {
  const requests: { route: string; body: unknown }[] = [];
  const routes: Record<string, AxiosAdapter> = {
    [`GET /v1/survey/${LIVE}/review`]: review(),
    [`PUT /v1/survey/${LIVE}/owner`]: createApiReply(200, {}),
    [`POST /v1/survey/${LIVE}/edit`]: createApiReply(201, { id: VERSION_ID }),
    [`PATCH /v1/survey/${VERSION_ID}`]: createApiReply(200, {}),
    [`PUT /v1/survey/${VERSION_ID}/status`]: statusReply,
    ...replaced,
  };
  const http = createAccountHttp((config) => {
    const route = `${config.method?.toUpperCase()} ${config.url}`;

    requests.push({
      route,
      body: config.data ? JSON.parse(config.data as string) : undefined,
    });

    return (routes[route] ?? createApiReply(404))(config);
  });

  return { http, requests, routes: () => requests.map(({ route }) => route) };
};

const run = (
  http: ReturnType<typeof setup>["http"],
  account = ADMIN,
  draft = edited(),
) =>
  publishVersion(http, account, draft, LIVE, "Nowy tytuł quizu", {
    createId: () => "new-id",
    read,
    readSections,
  });

describe("publishVersion()", () => {
  describe("given a published quiz with no owner and a reviewer's admin session", () => {
    it("takes the quiz, starts the version, writes only the change and publishes it", async () => {
      const { http, requests, routes } = setup();

      await expect(run(http)).resolves.toMatchObject({
        ok: true,
        value: {
          draftId: identityQuiz.id,
          surveyId: VERSION_ID,
          status: "approved",
          isPublic: true,
        },
      });
      expect(routes()).toEqual([
        `GET /v1/survey/${LIVE}/review`,
        `PUT /v1/survey/${LIVE}/owner`,
        `POST /v1/survey/${LIVE}/edit`,
        `PATCH /v1/survey/${VERSION_ID}`,
        `GET /v1/survey/${VERSION_ID}`,
        `PUT /v1/survey/${VERSION_ID}/status`,
        `PUT /v1/survey/${VERSION_ID}/status`,
      ]);
      expect(requests.map(({ body }) => body)).toEqual([
        undefined,
        { accountId: ADMIN.id, reason: "Nowy tytuł quizu" },
        {},
        expect.objectContaining({ title: { pl: "Nowy tytuł" } }),
        undefined,
        { status: "READY_FOR_REVIEW" },
        { status: "PUBLISHED", reason: "Nowy tytuł quizu" },
      ]);
    });
  });

  describe("given a quiz whose sections the API never had", () => {
    it("adds them all to the version, and removes none", async () => {
      const { http, routes } = setup({
        [`POST /v1/survey/${VERSION_ID}/result-sections`]: createApiReply(201, {
          id: "new-section",
        }),
      });

      await expect(
        publishVersion(http, ADMIN, edited(), LIVE, "Powód", {
          createId: () => "new-id",
          read,
          readSections: async () => [],
        }),
      ).resolves.toMatchObject({ ok: true });
      expect(
        routes().filter((route) => route.includes("result-sections")),
      ).toEqual(
        identityQuiz.resultModules.map(
          () => `POST /v1/survey/${VERSION_ID}/result-sections`,
        ),
      );
    });
  });

  describe("given sections of the version that cannot be read", () => {
    it("is unreachable, and writes nothing to the version", async () => {
      const { http, routes } = setup();

      await expect(
        publishVersion(http, ADMIN, edited(), LIVE, "Powód", {
          createId: () => "new-id",
          read,
          readSections: async () => undefined,
        }),
      ).resolves.toMatchObject({ ok: false, error: "unreachable" });
      expect(routes().at(-1)).toBe(`POST /v1/survey/${LIVE}/edit`);
    });
  });

  describe("given a quiz the admin owns and a session without the reviewer role", () => {
    it("does not take it again, and leaves the version waiting for review", async () => {
      const { http, routes } = setup({
        [`GET /v1/survey/${LIVE}/review`]: review("PUBLISHED", ADMIN.id),
      });

      await expect(
        run(http, createAuthAccount({ id: ADMIN.id, roles: ["ADMIN"] })),
      ).resolves.toMatchObject({ ok: true, value: { status: "in_review" } });
      expect(routes()).not.toContain(`PUT /v1/survey/${LIVE}/owner`);
      expect(
        routes().filter((route) => route.endsWith(`${VERSION_ID}/status`)),
      ).toHaveLength(1);
    });
  });

  describe("given a publication the API does not take", () => {
    it("is done all the same, with the version waiting for review", async () => {
      let moves = 0;
      const { http } = setup({
        [`PUT /v1/survey/${VERSION_ID}/status`]: (config) => {
          moves += 1;

          return moves === 1
            ? statusReply(config)
            : createApiReply(403)(config);
        },
      });

      await expect(run(http)).resolves.toMatchObject({
        ok: true,
        value: { status: "in_review" },
      });
    });
  });

  describe.each([
    ["a quiz of another account", review("PUBLISHED", "someone-else")],
    ["a quiz that is not published", review("REMOVED")],
    ["a quiz the API does not have", createApiReply(404)],
  ])("given %s", (_, reply) => {
    it("is source-changed and writes nothing", async () => {
      const { http, routes } = setup({
        [`GET /v1/survey/${LIVE}/review`]: reply,
      });

      await expect(run(http)).resolves.toEqual({
        ok: false,
        error: "source-changed",
      });
      expect(routes()).toEqual([`GET /v1/survey/${LIVE}/review`]);
    });
  });

  describe("given a version the public API cannot read after the admin became the owner", () => {
    it("is unreachable, and says the owner stays", async () => {
      const { http } = setup();

      await expect(
        publishVersion(http, ADMIN, edited(), LIVE, "Powód", {
          createId: () => "new-id",
          readSections,
          read: async (id: string): Promise<SurveyLoadResult> =>
            id === LIVE ? read(id) : { status: SurveyLoadStatus.Failed },
        }),
      ).resolves.toEqual({
        ok: false,
        error: "unreachable",
        ownerAssigned: true,
      });
    });
  });

  describe("given a draft whose languages are not the quiz's", () => {
    it("is languages-changed before anything is written", async () => {
      const { http, routes } = setup();
      const draft = edited();

      await expect(
        run(http, ADMIN, {
          ...draft,
          languages: { default: "pl", supported: ["pl", "en"] },
        }),
      ).resolves.toEqual({ ok: false, error: "languages-changed" });
      expect(routes()).toEqual([`GET /v1/survey/${LIVE}/review`]);
    });
  });

  describe("given a draft in a language the API does not have", () => {
    it("is refused as language before any request", async () => {
      const { http, routes } = setup();
      const draft = edited();

      await expect(
        run(http, ADMIN, {
          ...draft,
          languages: { default: "de", supported: ["de"] },
        }),
      ).resolves.toEqual({ ok: false, error: "language" });
      expect(routes()).toEqual([]);
    });
  });

  describe("given a refusal of the owner", () => {
    it("is source-changed, with nothing done", async () => {
      const { http } = setup({
        [`PUT /v1/survey/${LIVE}/owner`]: createApiReply(403),
      });

      await expect(run(http)).resolves.toEqual({
        ok: false,
        error: "source-changed",
      });
    });
  });

  describe.each([
    ["the new version", `POST /v1/survey/${LIVE}/edit`, "source-changed"],
    ["a write of the version", `PATCH /v1/survey/${VERSION_ID}`, "forbidden"],
    ["the send", `PUT /v1/survey/${VERSION_ID}/status`, "refused"],
  ])(
    "given a refusal of %s after the admin became the owner",
    (_, route, error) => {
      it(`is ${error}, and says the owner stays`, async () => {
        const { http } = setup({ [route]: createApiReply(403) });

        await expect(run(http)).resolves.toEqual({
          ok: false,
          error,
          ownerAssigned: true,
        });
      });
    },
  );

  describe("given a refusal of the new version of a quiz the admin owned already", () => {
    it("says nothing of an owner", async () => {
      const { http } = setup({
        [`GET /v1/survey/${LIVE}/review`]: review("PUBLISHED", ADMIN.id),
        [`POST /v1/survey/${LIVE}/edit`]: createApiReply(403),
      });

      await expect(run(http)).resolves.toEqual({
        ok: false,
        error: "source-changed",
      });
    });
  });

  describe("given a session that ended", () => {
    it("is signed-out", async () => {
      const { http } = setup({
        [`GET /v1/survey/${LIVE}/review`]: createApiReply(401),
      });

      await expect(run(http)).resolves.toEqual({
        ok: false,
        error: "signed-out",
      });
    });
  });

  describe("given an API that cannot be reached", () => {
    it("is unreachable", async () => {
      const { http } = setup({
        [`GET /v1/survey/${LIVE}/review`]: createApiError("ERR_NETWORK"),
      });

      await expect(run(http)).resolves.toEqual({
        ok: false,
        error: "unreachable",
      });
    });
  });

  describe("given a quiz the public API cannot read", () => {
    it("is unreachable, before anything is written", async () => {
      const { http, routes } = setup();

      await expect(
        publishVersion(http, ADMIN, edited(), LIVE, "Powód", {
          createId: () => "new-id",
          read: async () => ({ status: SurveyLoadStatus.Failed }),
        }),
      ).resolves.toEqual({ ok: false, error: "unreachable" });
      expect(routes()).toEqual([`GET /v1/survey/${LIVE}/review`]);
    });
  });
});
