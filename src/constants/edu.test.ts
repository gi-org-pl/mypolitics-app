import { describe, expect, it } from "vitest";

import { EDU_LESSON_STEPS } from "@/components/edu/EduLessonSteps/EduLessonSteps.constants";
import { EDU_USES } from "@/components/edu/EduUses/EduUses.constants";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import {
  EDU_DOWNLOADS,
  EDU_FILES_URL,
  EDU_GUIDE_CHAPTERS,
  EDU_GUIDE_FILE_ID,
  EDU_SCENARIOS,
  EDU_SURVEY,
} from "./edu";

const EDU_SLUGS = getPreparedQuizEntries()
  .filter(({ specialTags = [] }) =>
    specialTags.some((tag) => tag === "edu-programme" || tag === "edu-partner"),
  )
  .map((quiz) => quiz.slug);
const FILE_IDS = EDU_DOWNLOADS.map((file) => file.id);

describe("the educational section's content", () => {
  describe("given its texts", () => {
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

    it("gives every file an address whose extension is its format", () => {
      expect(
        EDU_DOWNLOADS.filter(
          (file) => !file.url?.endsWith(`.${file.format.toLowerCase()}`),
        ),
      ).toEqual([]);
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
