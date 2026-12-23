import { type AxiosAdapter, AxiosError } from "axios";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { QUIZ_PROJECT_IDS } from "@/constants/quiz";
import { QUIZ_LIST_DETAILS_TIMEOUT_MS } from "@/constants/quiz-list";
import {
  identityQuizProject,
  presidentialQuizProject,
} from "@/services/api/utils/project/readProject.fixtures";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { apiClient } from "./apiClient";
import { getQuizCatalogue } from "./getQuizCatalogue";

// The reply of the API as it is today: the list leaves out the time, the day
// and the colours, which the quiz itself has.
const LISTED = {
  id: "new",
  title: "Nowy quiz",
  questionCount: 12,
  tags: ["listing", "politics"],
  slugs: ["new-quiz"],
  project: { id: "project", totalSolvedSurveys: 3 },
  orientations: [{ id: "a", generalName: "A" }],
};
const DETAILS = {
  averageFinishTime: 4,
  createdAt: "2026-12-21T10:00:00.000Z",
  orientations: [
    { id: "a", type: "PARTY", generalName: "A", color: "#112233" },
  ],
};
const PREPARED = getPreparedQuizEntries();
const KNOWN = PREPARED[0];

// The quizzes the app has a project of, as the API sends each of them: none
// has a tag or a slug there.
const toSurvey = (id: string, projectId: string, title: string) => ({
  id,
  projectId,
  title,
  description: `O quizie: ${title}`,
  tags: [],
  slugs: [],
  questions: [{ id: "q1" }, { id: "q2" }],
  ...DETAILS,
});
const IDENTITY = toSurvey(
  identityQuizProject.latestSurveyId,
  identityQuizProject.id,
  "Tożsamościowy",
);
const PRESIDENTIAL = toSurvey(
  presidentialQuizProject.latestSurveyId,
  presidentialQuizProject.id,
  "Prezydencki",
);
const IDENTITY_URLS = [
  `/v1/project/${IDENTITY.projectId}`,
  `/v1/survey/${IDENTITY.id}`,
];
const PRESIDENTIAL_URLS = [
  `/v1/project/${PRESIDENTIAL.projectId}`,
  `/v1/survey/${PRESIDENTIAL.id}`,
];
const PROJECT_ROUTES = {
  [`GET ${IDENTITY_URLS[0]}`]: createApiReply(200, {
    ...identityQuizProject,
    totalSolvedSurveys: 400,
  }),
  [`GET ${IDENTITY_URLS[1]}`]: createApiReply(200, IDENTITY),
  [`GET ${PRESIDENTIAL_URLS[0]}`]: createApiReply(200, {
    ...presidentialQuizProject,
    totalSolvedSurveys: 500,
  }),
  [`GET ${PRESIDENTIAL_URLS[1]}`]: createApiReply(200, PRESIDENTIAL),
};

// The same quizzes once a version of each is published and tagged.
const toTagged = (projectId: string, tags: string[]) => ({
  ...LISTED,
  ...DETAILS,
  id: `tagged-${projectId}`,
  tags,
  slugs: [],
  project: { id: projectId, totalSolvedSurveys: 9 },
});
const TAGGED = [
  toTagged(IDENTITY.projectId, ["listing", "hero"]),
  toTagged(PRESIDENTIAL.projectId, ["listing", "featured"]),
];

const realAdapter = apiClient.defaults.adapter;
const adapter = vi.fn<AxiosAdapter>();
const loadKnown = vi.fn<() => Promise<QuizListEntry[] | undefined>>();

const getUrls = () => adapter.mock.calls.map(([{ url }]) => url);
const getSlug = (projectId: string) =>
  Object.entries(QUIZ_PROJECT_IDS).find(([, id]) => id === projectId)?.[0];

// The API with a list and the two projects of the app; `routes` win over
// theirs.
const answerWith = (
  list: unknown[],
  routes: Record<string, AxiosAdapter> = {},
) => {
  adapter.mockImplementation(
    routeRequests({
      "GET /v1/survey": createApiReply(200, list),
      ...PROJECT_ROUTES,
      ...routes,
    }),
  );
};

// The list as it was read before a new version of the identity quiz came out.
const readBefore = async () => {
  answerWith([TAGGED[1]]);

  const quizzes = await getQuizCatalogue("pl", loadKnown);

  return quizzes.map((quiz) => ({ ...quiz, surveyId: `old-${quiz.surveyId}` }));
};

describe("getQuizCatalogue()", () => {
  beforeEach(() => {
    adapter.mockReset();
    loadKnown.mockReset().mockResolvedValue(undefined);
    apiClient.defaults.adapter = adapter;
  });

  afterAll(() => {
    apiClient.defaults.adapter = realAdapter;
  });

  describe("given a quiz that was published and tagged after the site was built", () => {
    it("is in the list with everything its card shows", async () => {
      adapter.mockImplementation(
        routeRequests({
          "GET /v1/survey": createApiReply(200, [LISTED]),
          "GET /v1/survey/new": createApiReply(200, DETAILS),
        }),
      );
      loadKnown.mockResolvedValue([KNOWN]);

      await expect(getQuizCatalogue("pl", loadKnown)).resolves.toEqual([
        {
          surveyId: "new",
          hasDetails: true,
          slug: "new-quiz",
          projectId: "project",
          name: "Nowy quiz",
          category: "social",
          tags: ["politics"],
          specialTags: ["listing"],
          questionCount: 12,
          minutes: 4,
          takers: 3,
          publishedAt: "2026-12-21T10:00:00.000Z",
          colors: ["#112233"],
          resultKinds: ["party"],
          orientations: [{ name: "A", color: "#112233" }],
        },
      ]);
      expect(adapter.mock.calls[0][0].params).toEqual({
        tags: "listing,hero,featured,edu-programme,edu-partner",
        lang: "pl",
      });
    });

    it("is there without its details when they cannot be read", async () => {
      adapter.mockImplementation(
        routeRequests({ "GET /v1/survey": createApiReply(200, [LISTED]) }),
      );

      await expect(getQuizCatalogue("pl", loadKnown)).resolves.toMatchObject([
        { slug: "new-quiz", hasDetails: false },
      ]);
    });
  });

  describe("given a quiz the caller knows already", () => {
    it("takes its details from there and its tags from the API", async () => {
      adapter.mockImplementation(
        createApiReply(200, [
          { ...LISTED, id: KNOWN.surveyId, tags: ["listing", "hero"] },
          ...TAGGED,
        ]),
      );
      loadKnown.mockResolvedValue([KNOWN]);

      const [quiz] = await getQuizCatalogue("pl", loadKnown);

      expect(quiz).toMatchObject({
        name: "Nowy quiz",
        specialTags: ["listing", "hero"],
        minutes: KNOWN.minutes,
        orientations: KNOWN.orientations,
        hasDetails: true,
      });
      expect(getUrls()).toEqual(["/v1/survey"]);
    });
  });

  describe("given a list that holds everything", () => {
    it("asks for nothing more", async () => {
      adapter.mockImplementation(
        createApiReply(200, [{ ...LISTED, ...DETAILS }, ...TAGGED]),
      );

      await expect(getQuizCatalogue("pl", loadKnown)).resolves.toMatchObject([
        { slug: "new-quiz", minutes: 4 },
        { surveyId: TAGGED[0].id, specialTags: ["listing", "hero"] },
        { surveyId: TAGGED[1].id, specialTags: ["listing", "featured"] },
      ]);
      expect(getUrls()).toEqual(["/v1/survey"]);
      expect(loadKnown).not.toHaveBeenCalled();
    });
  });

  describe("given an item that is no quiz", () => {
    it("leaves it out", async () => {
      adapter.mockImplementation(
        createApiReply(200, [{ id: 5 }, { ...LISTED, ...DETAILS }]),
      );

      await expect(getQuizCatalogue("pl", loadKnown)).resolves.toHaveLength(1);
    });
  });

  describe("given an empty list", () => {
    it("is empty", async () => {
      adapter.mockImplementation(createApiReply(200, []));

      await expect(getQuizCatalogue("pl", loadKnown)).resolves.toEqual([]);
    });
  });

  describe("given the app's projects without a tagged quiz", () => {
    it("adds the latest quiz of each after the quizzes of the API, with the app's address and tags", async () => {
      answerWith([{ ...LISTED, ...DETAILS }]);

      const [listed, identity, presidential, ...rest] = await getQuizCatalogue(
        "pl",
        loadKnown,
      );

      expect(rest).toEqual([]);
      expect(listed.slug).toBe("new-quiz");
      expect(identity).toEqual({
        surveyId: IDENTITY.id,
        hasDetails: true,
        slug: getSlug(IDENTITY.projectId),
        projectId: IDENTITY.projectId,
        name: "Tożsamościowy",
        description: "O quizie: Tożsamościowy",
        category: "social",
        tags: ["politics"],
        specialTags: ["hero", "listing"],
        questionCount: 2,
        minutes: 4,
        takers: 400,
        publishedAt: "2026-12-21T10:00:00.000Z",
        colors: ["#112233"],
        resultKinds: ["party"],
        orientations: [{ name: "A", color: "#112233" }],
      });
      expect(presidential).toMatchObject({
        surveyId: PRESIDENTIAL.id,
        slug: getSlug(PRESIDENTIAL.projectId),
        category: "electoral",
        tags: ["elections", "politics"],
        specialTags: ["featured", "listing"],
        takers: 500,
      });
    });

    it("reads only the project whose quiz is not tagged", async () => {
      answerWith([TAGGED[0]]);

      await expect(getQuizCatalogue("pl", loadKnown)).resolves.toMatchObject([
        { surveyId: TAGGED[0].id, takers: 9 },
        { surveyId: PRESIDENTIAL.id },
      ]);
      expect(getUrls()).toEqual(["/v1/survey", ...PRESIDENTIAL_URLS]);
    });

    it("reads no quiz the caller knows already, and gives it the count of now", async () => {
      const identitySlug = getSlug(IDENTITY.projectId);
      const prepared = PREPARED.filter(({ slug }) => slug === identitySlug);
      const [before] = prepared.map((entry) => ({
        ...entry,
        surveyId: IDENTITY.id,
        takers: 1,
      }));

      answerWith([TAGGED[1]]);
      loadKnown.mockResolvedValue([before]);

      await expect(getQuizCatalogue("pl", loadKnown)).resolves.toEqual([
        expect.objectContaining({ surveyId: TAGGED[1].id }),
        { ...before, takers: 400 },
      ]);
      expect(getUrls()).toEqual(["/v1/survey", IDENTITY_URLS[0]]);
    });

    it.each([
      ["the project", IDENTITY_URLS[0], createApiReply(500)],
      ["the quiz", IDENTITY_URLS[1], createApiError(AxiosError.ECONNABORTED)],
    ])(
      "keeps the quiz the caller knows when the API does not answer (%s)",
      async (_, url, reply) => {
        const before = await readBefore();

        answerWith([TAGGED[1]], { [`GET ${url}`]: reply });
        loadKnown.mockResolvedValue(before);

        const [, ...added] = await getQuizCatalogue("pl", loadKnown);

        expect(added).toEqual([before[1]]);
      },
    );

    it.each([
      ["the project", IDENTITY_URLS[0]],
      ["the quiz", IDENTITY_URLS[1]],
    ])(
      "drops the quiz the caller knows once the API says it is gone (%s)",
      async (_, url) => {
        const before = await readBefore();

        answerWith([TAGGED[1]], { [`GET ${url}`]: createApiReply(404) });
        loadKnown.mockResolvedValue(before);

        await expect(getQuizCatalogue("pl", loadKnown)).resolves.toHaveLength(
          1,
        );
      },
    );

    it("waits for each of its requests for a limited time", async () => {
      answerWith([TAGGED[1]]);

      await getQuizCatalogue("pl", loadKnown);

      expect(
        adapter.mock.calls.slice(1).map(([{ url, timeout }]) => [url, timeout]),
      ).toEqual(
        IDENTITY_URLS.map((url) => [url, QUIZ_LIST_DETAILS_TIMEOUT_MS]),
      );
    });

    it("leaves the hero to the quiz the API has for it", async () => {
      answerWith([{ ...LISTED, ...DETAILS, tags: ["listing", "hero"] }]);

      const quizzes = await getQuizCatalogue("pl", loadKnown);

      expect(quizzes.map(({ specialTags }) => specialTags)).toEqual([
        ["listing", "hero"],
        ["listing"],
        ["featured", "listing"],
      ]);
    });

    it.each([
      ["the project", IDENTITY_URLS[0], createApiReply(500)],
      ["the quiz", IDENTITY_URLS[1], createApiError(AxiosError.ERR_NETWORK)],
      [
        "a project without a quiz to take",
        IDENTITY_URLS[0],
        createApiReply(200, { ...identityQuizProject, latestSurveyId: null }),
      ],
    ])(
      "shows the others when one cannot be read (%s)",
      async (_, url, reply) => {
        answerWith([{ ...LISTED, ...DETAILS }], { [`GET ${url}`]: reply });

        await expect(getQuizCatalogue("pl", loadKnown)).resolves.toMatchObject([
          { slug: "new-quiz" },
          { surveyId: PRESIDENTIAL.id },
        ]);
      },
    );
  });

  describe("given a copy of such a quiz in another project", () => {
    it("never takes the copy for the quiz", async () => {
      answerWith([{ ...LISTED, ...DETAILS, title: IDENTITY.title, slugs: [] }]);

      const quizzes = await getQuizCatalogue("pl", loadKnown);

      expect(quizzes.map(({ surveyId }) => surveyId)).toEqual([
        "new",
        IDENTITY.id,
        PRESIDENTIAL.id,
      ]);
    });

    it("refuses a survey that says it is of another project", async () => {
      answerWith([], {
        [`GET ${IDENTITY_URLS[1]}`]: createApiReply(200, {
          ...IDENTITY,
          projectId: "another-project",
        }),
      });

      await expect(getQuizCatalogue("pl", loadKnown)).resolves.toMatchObject([
        { surveyId: PRESIDENTIAL.id },
      ]);
    });
  });

  describe("given an API that does not give a list", () => {
    it.each([
      ["no reply", createApiError(AxiosError.ERR_NETWORK)],
      ["something else", createApiReply(200, "<!doctype html>")],
    ])("rejects (%s)", async (_, reply) => {
      adapter.mockImplementation(reply);

      await expect(getQuizCatalogue("pl", loadKnown)).rejects.toThrow();
    });
  });
});
