import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { EDU_LESSON_STEPS } from "@/components/edu/EduLessonSteps/EduLessonSteps.constants";
import { EDU_USES } from "@/components/edu/EduUses/EduUses.constants";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";

import {
  EDU_DOWNLOADS,
  EDU_FILES_URL,
  EDU_GUIDE_CHAPTERS,
  EDU_GUIDE_FILE_ID,
  EDU_QUIZZES,
  EDU_SCENARIOS,
  EDU_SURVEY,
} from "./edu";
import { QUIZ_PROJECT_IDS } from "./quiz";
import { QUIZ_CATALOGUE } from "./quiz-catalogue";
import { MOCKED_QUIZ_PROJECT_IDS } from "./survey";

const EDU_SLUGS = [...EDU_QUIZZES.programme, ...EDU_QUIZZES.partners].map(
  (quiz) => quiz.slug,
);
const FILE_IDS = EDU_DOWNLOADS.map((file) => file.id);

describe("the educational section's content", () => {
  describe("given its quizzes", () => {
    it("names only quizzes the app has a page for", () => {
      const known = [
        ...Object.keys(QUIZ_PROJECT_IDS),
        ...Object.keys(MOCKED_QUIZ_PROJECT_IDS),
      ];

      expect(EDU_SLUGS.filter((slug) => !known.includes(slug))).toEqual([]);
    });

    it("keeps them out of the main catalogue", () => {
      const catalogue = QUIZ_CATALOGUE.map((quiz) => quiz.slug);

      expect(EDU_SLUGS.filter((slug) => catalogue.includes(slug))).toEqual([]);
    });

    it("lists each quiz once", () => {
      expect(new Set(EDU_SLUGS).size).toBe(EDU_SLUGS.length);
    });

    it("closes every Polish quotation mark with the Polish one", () => {
      const names = Object.values(EDU_QUIZZES)
        .flat()
        .map((quiz) => readQuizText(quiz.name, i18n));

      expect(names.filter((name) => /„[^”]*(“|$)/.test(name))).toEqual([]);
    });

    it("ends every description with a full stop", () => {
      const descriptions = EDU_QUIZZES.programme.map((quiz) =>
        quiz.description ? readQuizText(quiz.description, i18n) : "",
      );

      expect(descriptions.filter((text) => !text.endsWith("."))).toEqual([]);
    });

    // Some of the quizzes have questions without an explanation.
    it("promises no explanation for every question", () => {
      const texts = [
        ...EDU_LESSON_STEPS,
        ...EDU_USES,
        ...EDU_GUIDE_CHAPTERS,
      ].map((item) => item.text.message ?? "");

      expect(
        texts.filter((text) => /każde pytanie ma wyjaśnienie/i.test(text)),
      ).toEqual([]);
    });
  });

  describe("given its files", () => {
    it("gives each its own identifier", () => {
      expect(new Set(FILE_IDS).size).toBe(FILE_IDS.length);
    });

    it("has the guide among them", () => {
      expect(FILE_IDS).toContain(EDU_GUIDE_FILE_ID);
    });

    it("keeps every uploaded file in the section's folder, with its size", () => {
      const uploaded = EDU_DOWNLOADS.filter((file) => file.url !== undefined);

      expect(
        uploaded.filter(
          (file) =>
            !file.url?.startsWith(`${EDU_FILES_URL}/`) ||
            !(file.sizeBytes && file.sizeBytes > 0),
        ),
      ).toEqual([]);
    });
  });

  describe("given its scenarios", () => {
    it("points every scenario at files that exist", () => {
      const named = EDU_SCENARIOS.flatMap((scenario) => [
        scenario.scenarioFileId,
        scenario.worksheetFileId,
      ]);

      expect(named.filter((id) => !FILE_IDS.includes(id))).toEqual([]);
    });

    it("builds a scenario only on a quiz of the section", () => {
      const slugs = EDU_SCENARIOS.flatMap((scenario) =>
        scenario.quizSlug ? [scenario.quizSlug] : [],
      );

      expect(slugs.filter((slug) => !EDU_SLUGS.includes(slug))).toEqual([]);
    });
  });

  describe("given the survey", () => {
    it("has a start address within the app whenever it is live", () => {
      const startPath =
        EDU_SURVEY.state === "live" ? EDU_SURVEY.startPath : "/";

      expect(startPath.startsWith("/")).toBe(true);
    });
  });
});
