// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";

import { QUIZ_PROJECT_IDS } from "@/constants/quiz";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { loadListedQuizSlugs } from "./loadListedQuizSlugs";

const TIMEOUT_MS = 60_000; // it transforms the modules of the loader itself

describe("loadListedQuizSlugs()", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    Reflect.deleteProperty(globalThis, "listedQuizSlugs");
  });

  describe("given a build that does not need the list", () => {
    it("gives none", async () => {
      vi.stubEnv("VITE_QUIZ_LIST_MIN", "");

      await expect(loadListedQuizSlugs()).resolves.toEqual([]);
    });
  });

  describe("given a build that needs it", () => {
    it(
      "gives every quiz of the list without a page of its own, read once",
      async () => {
        vi.stubEnv("VITE_QUIZ_MOCKS", "true");
        vi.stubEnv("VITE_QUIZ_LIST_OFFLINE", "true");
        vi.stubEnv("VITE_QUIZ_LIST_MIN", "1");

        const slugs = await loadListedQuizSlugs();
        const expected = getPreparedQuizEntries()
          .map(({ slug }) => slug)
          .filter((slug) => !(slug in QUIZ_PROJECT_IDS));

        expect(slugs).toHaveLength(expected.length);
        expect(new Set(slugs)).toEqual(new Set(expected));
        await expect(loadListedQuizSlugs()).resolves.toBe(slugs);
      },
      TIMEOUT_MS,
    );

    it(
      "rejects when the list is shorter than the build needs",
      async () => {
        vi.stubEnv("VITE_QUIZ_MOCKS", "true");
        vi.stubEnv("VITE_QUIZ_LIST_OFFLINE", "true");
        vi.stubEnv("VITE_QUIZ_LIST_MIN", "1000");

        await expect(loadListedQuizSlugs()).rejects.toThrow(
          "the build needs 1000",
        );
      },
      TIMEOUT_MS,
    );
  });
});
