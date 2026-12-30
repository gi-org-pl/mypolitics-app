import { type AxiosAdapter, AxiosError } from "axios";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { QUIZ_LIST_TAGS } from "@/constants/quiz-list";
import {
  RESEARCH_PROBE_TAG,
  RESEARCH_PROBE_TIMEOUT_MS,
} from "@/constants/research-probe";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeResultSections } from "@/utils/vitest/api/routeResultSections";

import { apiClient } from "./apiClient";
import { getResearchProbe } from "./getResearchProbe";

const OLDER_ID = "60beb898-a4e4-4160-88c4-07a9931ab499";
const NEWER_ID = "a7c3f7c8-5f0e-4b7e-8c39-8a1b8b9f5d10";

const createListed = (id: string) => ({
  id,
  title: "Przykładowe badanie",
  tags: [RESEARCH_PROBE_TAG],
  slugs: [`slug-of-${id}`],
  project: { id: `project-of-${id}` },
});

const createQuiz = (id: string, overrides: Record<string, unknown> = {}) => ({
  id,
  title: "Przykładowe badanie",
  type: "OFFICIAL",
  defaultLanguage: "pl",
  supportedLanguages: ["pl"],
  createdAt: "2026-01-01T10:00:00.000Z",
  questions: [
    {
      id: "q1",
      text: "Stwierdzenie.",
      status: "LIVE",
      possibleAnswers: [{ id: "a1", text: "Tak", weight: 1 }],
    },
  ],
  ...overrides,
});

const OLDER = createQuiz(OLDER_ID);
const NEWER = createQuiz(NEWER_ID, { createdAt: "2026-02-01T10:00:00.000Z" });

const defaultAdapter = apiClient.defaults.adapter;
const listAdapter = vi.fn<AxiosAdapter>();
const quizAdapter = vi.fn<AxiosAdapter>();

const giveQuizzes = (...quizzes: ReturnType<typeof createQuiz>[]) => {
  listAdapter.mockImplementation(
    createApiReply(
      200,
      quizzes.map(({ id }) => createListed(id)),
    ),
  );
  quizAdapter.mockImplementation((config) => {
    const quiz = quizzes.find(({ id }) => config.url?.endsWith(id));

    return createApiReply(quiz === undefined ? 404 : 200, quiz)(config);
  });
};

describe("getResearchProbe()", () => {
  beforeEach(() => {
    listAdapter.mockReset();
    quizAdapter.mockReset();
    apiClient.defaults.adapter = routeResultSections(
      (config) =>
        (config.url === "/v1/survey" ? listAdapter : quizAdapter)(config),
      createApiReply(200, []),
    );
  });

  afterAll(() => {
    apiClient.defaults.adapter = defaultAdapter;
  });

  describe("given one published quiz with the tag", () => {
    it("is that quiz with its questions, though it has nothing to match with", async () => {
      giveQuizzes(OLDER);

      await expect(getResearchProbe("pl")).resolves.toMatchObject({
        id: OLDER_ID,
        name: "Przykładowe badanie",
        orientations: [],
        questions: [{ id: "q1" }],
      });
    });

    it("asks the list for the tag alone, for a limited time and with the caller's signal", async () => {
      const { signal } = new AbortController();

      giveQuizzes(OLDER);
      await getResearchProbe("pl", signal);

      expect(listAdapter).toHaveBeenCalledTimes(1);
      expect(listAdapter.mock.calls[0][0]).toMatchObject({
        params: { tags: "research-probe", lang: "pl" },
        timeout: RESEARCH_PROBE_TIMEOUT_MS,
      });
      expect(listAdapter.mock.calls[0][0].signal).toBe(signal);
      expect(quizAdapter.mock.calls[0][0].signal).toBe(signal);
    });

    it("does not offer a quiz that is not written in the language", async () => {
      giveQuizzes(OLDER);

      await expect(getResearchProbe("en")).resolves.toBeUndefined();
    });
  });

  describe("given more than one", () => {
    it("is the one made last, whatever the order of the list", async () => {
      giveQuizzes(OLDER, NEWER);
      expect((await getResearchProbe("pl"))?.id).toBe(NEWER_ID);

      giveQuizzes(NEWER, OLDER);
      expect((await getResearchProbe("pl"))?.id).toBe(NEWER_ID);
    });

    it("is another one when the newest cannot be read", async () => {
      giveQuizzes(OLDER, { ...NEWER, questions: [] });

      expect((await getResearchProbe("pl"))?.id).toBe(OLDER_ID);
    });
  });

  describe("given nothing to offer", () => {
    it.each<[string, AxiosAdapter]>([
      ["no tagged quiz", createApiReply(200, [])],
      ["a page instead of a list", createApiReply(200, "<html></html>")],
      ["503", createApiReply(503)],
      ["no answer in time", createApiError(AxiosError.ETIMEDOUT)],
    ])("is nothing on %s and asks for no quiz", async (_, reply) => {
      listAdapter.mockImplementation(reply);

      await expect(getResearchProbe("pl")).resolves.toBeUndefined();
      expect(quizAdapter).not.toHaveBeenCalled();
    });

    it("is nothing when the quiz itself cannot be read", async () => {
      giveQuizzes(OLDER);
      quizAdapter.mockImplementation(createApiReply(503));

      await expect(getResearchProbe("pl")).resolves.toBeUndefined();
    });
  });

  describe("given the lists of the app", () => {
    it("is on none of them, since they are not asked for by this tag", () => {
      expect(QUIZ_LIST_TAGS).not.toContain(RESEARCH_PROBE_TAG);
    });
  });
});
