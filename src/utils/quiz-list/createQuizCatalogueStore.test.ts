import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { QUIZ_LIST_MAX_AGE_MS } from "@/constants/quiz-list";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { createQuizCatalogueStore } from "./createQuizCatalogueStore";

const list = (slug: string): QuizListEntry[] => [
  { ...createCatalogueQuiz({ slug }), surveyId: slug, hasDetails: true },
];
const BUILT = list("built");
const FRESH = list("fresh");

const setup = () => {
  const load = vi.fn(
    async (
      _language: string,
      _loadKnown: () => Promise<QuizListEntry[] | undefined>,
    ) => FRESH,
  );
  const loadSnapshot = vi.fn(
    async (): Promise<QuizListEntry[] | undefined> => BUILT,
  );

  return {
    load,
    loadSnapshot,
    store: createQuizCatalogueStore({ load, loadSnapshot }),
  };
};

describe("createQuizCatalogueStore()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-22T10:00:00.000Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("given a visit that knows nothing yet", () => {
    it("restores the list of the build, asked for once, and is not done reading", async () => {
      const { loadSnapshot, store } = setup();

      expect(store.peek("pl")).toBeUndefined();
      await expect(store.restore("pl")).resolves.toBe(BUILT);
      await expect(store.restore("pl")).resolves.toBe(BUILT);
      expect(loadSnapshot).toHaveBeenCalledTimes(1);
      expect(store.peek("pl")).toBeUndefined();
    });
  });

  describe("given a page that came with a list", () => {
    it("knows it at once and still asks the API, with it as what is known", async () => {
      const { load, loadSnapshot, store } = setup();

      store.keep("pl", BUILT);

      expect(store.peek("pl")).toBe(BUILT);
      load.mockImplementationOnce(async (_, loadKnown) => [
        ...((await loadKnown()) ?? []),
        ...FRESH,
      ]);
      await expect(store.read("pl")).resolves.toEqual([...BUILT, ...FRESH]);
      expect(loadSnapshot).not.toHaveBeenCalled();
    });
  });

  describe("given a build of the site without any quiz", () => {
    it("knows nothing until the API answers, neither from the build nor from the page", async () => {
      const { load, loadSnapshot, store } = setup();

      loadSnapshot.mockResolvedValueOnce([]);
      store.keep("pl", []);

      expect(store.peek("pl")).toBeUndefined();
      await expect(store.restore("pl")).resolves.toBeUndefined();

      load.mockResolvedValueOnce([]);
      await store.read("pl");

      expect(store.peek("pl")).toEqual([]);
      await expect(store.restore("pl")).resolves.toEqual([]);
    });

    it("keeps the list of a later page that has quizzes", () => {
      const { store } = setup();

      store.keep("pl", []);
      store.keep("pl", BUILT);

      expect(store.peek("pl")).toBe(BUILT);
    });
  });

  describe("given a list read from the API", () => {
    it("is not replaced by the list of the next page", async () => {
      const { store } = setup();

      await store.read("pl");
      store.keep("pl", BUILT);

      expect(store.peek("pl")).toBe(FRESH);
    });

    it("is asked for again only once it is old", async () => {
      const { load, store } = setup();

      await store.read("pl");
      vi.advanceTimersByTime(QUIZ_LIST_MAX_AGE_MS - 1);
      await store.read("pl");

      expect(load).toHaveBeenCalledTimes(1);

      vi.advanceTimersByTime(1);
      await store.read("pl");

      expect(load).toHaveBeenCalledTimes(2);
    });

    it("is kept for each language on its own", async () => {
      const { load, store } = setup();

      await store.read("pl");
      await store.read("en");

      expect(load.mock.calls.map(([language]) => language)).toEqual([
        "pl",
        "en",
      ]);
    });
  });

  describe("given readers that come at the same time", () => {
    it("asks the API once for all of them", async () => {
      const { load, store } = setup();

      await Promise.all([store.read("pl"), store.read("pl")]);

      expect(load).toHaveBeenCalledTimes(1);
    });
  });

  describe("given an API that fails", () => {
    it("rejects, and asks again the next time", async () => {
      const { load, store } = setup();

      load.mockRejectedValueOnce(new Error("no API"));

      await expect(store.read("pl")).rejects.toThrow("no API");
      await expect(store.read("pl")).resolves.toBe(FRESH);
    });
  });
});
