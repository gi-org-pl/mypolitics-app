import { describe, expect, it } from "vitest";

import { QUIZ_PROJECT_IDS, QUIZ_PROJECT_TAGS } from "@/constants/quiz";
import { QUIZ_FUNDING_TAGS } from "@/constants/quiz-funding-tags";
import { QUIZ_SPECIAL_TAGS, QUIZ_TAGS } from "@/constants/quiz-tags";
import quizList from "@/utils/vitest/quiz-list.json";

import table from "./quizzes-in-api.json";

const { quizzes, specialTags, fundingTags, topics } = table;

describe("the table of the quizzes the API has to have", () => {
  it("names every quiz of the lists once", () => {
    expect(quizzes.map(({ slug }) => slug).sort()).toEqual(
      quizList.map(({ slugs }) => slugs[0]).sort(),
    );
  });

  it("knows the tags of the app, and no other", () => {
    expect(Object.keys(specialTags).sort()).toEqual(
      Object.keys(QUIZ_SPECIAL_TAGS).sort(),
    );
    expect(Object.keys(fundingTags).sort()).toEqual(
      Object.keys(QUIZ_FUNDING_TAGS).sort(),
    );
    expect(Object.keys(topics).sort()).toEqual(Object.keys(QUIZ_TAGS).sort());
  });

  it("finds a quiz the app has a page for by its project, with its tags", () => {
    const byProject = quizzes.flatMap(({ projectId, ...quiz }) =>
      projectId ? [{ ...quiz, projectId }] : [],
    );

    expect(
      Object.fromEntries(
        byProject.map(({ slug, projectId }) => [slug, projectId]),
      ),
    ).toEqual(QUIZ_PROJECT_IDS);

    for (const quiz of byProject) {
      expect([...quiz.specialTags, ...quiz.topics].sort()).toEqual(
        [...QUIZ_PROJECT_TAGS[quiz.projectId]].sort(),
      );
    }
  });

  it("tells any two of the other quizzes apart by their counts", () => {
    const counts = quizzes.flatMap((quiz) =>
      quiz.counts ? [JSON.stringify(quiz.counts)] : [],
    );

    expect(new Set(counts).size).toBe(quizzes.length - 2);
  });
});
