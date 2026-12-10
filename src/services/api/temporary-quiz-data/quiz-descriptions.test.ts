import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { quizBundleSchema } from "@/services/api/schemas/quizBundle";

import { TEMPORARY_MOCKED_QUIZZES } from "./mocked-quizzes";
import { TEMPORARY_QUIZ_DESCRIPTIONS } from "./quiz-descriptions";

// The descriptions the old quizzes get (#775), as the committed bundles carry
// them.

const readBundle = (slug: string) =>
  quizBundleSchema.parse(
    JSON.parse(
      readFileSync(
        resolve(
          `src/services/api/temporary-quiz-data/quiz-bundle-${slug}.json`,
        ),
        "utf8",
      ),
    ),
  );

describe("TEMPORARY_QUIZ_DESCRIPTIONS", () => {
  it("names only mocked quizzes", () => {
    expect(
      Object.keys(TEMPORARY_QUIZ_DESCRIPTIONS).filter(
        (slug) => !Object.hasOwn(TEMPORARY_MOCKED_QUIZZES, slug),
      ),
    ).toEqual([]);
  });

  describe.each(Object.keys(TEMPORARY_QUIZ_DESCRIPTIONS))(
    "given the descriptions of the mocked quiz %s",
    (slug) => {
      const { quiz, orientations: byType = {} } =
        TEMPORARY_QUIZ_DESCRIPTIONS[slug];
      const { survey } = readBundle(slug);

      it("is in the bundle as the quiz's own description", () => {
        if (quiz !== undefined) expect(survey.description.pl).toBe(quiz);
      });

      it("is in the bundle as the description of each orientation of its type and name", () => {
        for (const [type, byName = {}] of Object.entries(byType)) {
          for (const [name, description] of Object.entries(byName)) {
            const found = survey.orientations.filter(
              (each) => each.type === type && each.generalName.pl === name,
            );

            expect([name, found.length > 0]).toEqual([name, true]);

            for (const orientation of found) {
              expect(orientation.description.pl).toBe(description);
            }
          }
        }
      });

      it("never repeats the name as the description", () => {
        for (const [, byName = {}] of Object.entries(byType)) {
          for (const [name, description] of Object.entries(byName)) {
            expect(description.trim()).not.toBe(name.trim());
          }
        }
      });
    },
  );
});
