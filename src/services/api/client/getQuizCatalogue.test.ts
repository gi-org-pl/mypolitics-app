import { type AxiosAdapter, AxiosError } from "axios";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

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
const [KNOWN] = getPreparedQuizEntries();

const realAdapter = apiClient.defaults.adapter;
const adapter = vi.fn<AxiosAdapter>();
const loadKnown = vi.fn<() => Promise<QuizListEntry[] | undefined>>();

const getUrls = () => adapter.mock.calls.map(([{ url }]) => url);

describe("getQuizCatalogue()", () => {
  beforeEach(() => {
    vi.spyOn(Date, "now").mockReturnValue(
      Date.parse("2026-12-30T12:00:00.000Z"),
    );
    adapter.mockReset();
    loadKnown.mockReset().mockResolvedValue(undefined);
    apiClient.defaults.adapter = adapter;
  });

  afterAll(() => {
    vi.restoreAllMocks();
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
          ranking: { score: 46.09, completions: 3 },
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
        ranking: { score: 58.64, completions: 3 },
      });
      expect(getUrls()).toEqual(["/v1/survey"]);
    });
  });

  describe("given a list that holds everything", () => {
    it("asks for nothing more", async () => {
      adapter.mockImplementation(
        createApiReply(200, [{ ...LISTED, ...DETAILS }]),
      );

      await expect(getQuizCatalogue("pl", loadKnown)).resolves.toMatchObject([
        { slug: "new-quiz", minutes: 4 },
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
    it("is empty, and asks for nothing more", async () => {
      adapter.mockImplementation(createApiReply(200, []));

      await expect(getQuizCatalogue("pl", loadKnown)).resolves.toEqual([]);
      expect(getUrls()).toEqual(["/v1/survey"]);
      expect(loadKnown).not.toHaveBeenCalled();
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
