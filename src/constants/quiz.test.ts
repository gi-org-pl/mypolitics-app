import { describe, expect, it } from "vitest";

import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { QUIZ_PROJECT_IDS, QUIZ_PROJECT_TAGS } from "./quiz";

describe("QUIZ_PROJECT_TAGS", () => {
  it("has the tags of the lists for every quiz with a project, and for no other", () => {
    expect(QUIZ_PROJECT_TAGS).toEqual(
      Object.fromEntries(
        Object.entries(QUIZ_PROJECT_IDS).map(([slug, projectId]) => {
          const quiz = QUIZ_CATALOGUE.find((entry) => entry.slug === slug);

          return [
            projectId,
            [...(quiz?.specialTags ?? []), ...(quiz?.tags ?? [])],
          ];
        }),
      ),
    );
  });
});
