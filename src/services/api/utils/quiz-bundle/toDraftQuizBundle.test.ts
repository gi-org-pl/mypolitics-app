import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";
import { describe, expect, it } from "vitest";

import { quizBundleSchema } from "@/services/api/schemas/quizBundle";
import {
  TEMPORARY_DRAFT_QUIZ_TAGS,
  TEMPORARY_DRAFT_QUIZZES,
} from "@/services/api/temporary-quiz-data/mocked-quizzes";
import { TEMPORARY_ORIENTATION_COLORS } from "@/services/api/temporary-quiz-data/orientation-colors";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import { toDraftQuizBundle } from "./toDraftQuizBundle";

// The generator of the bundles of the mocked quizzes made as drafts: run with
// UPDATE_QUIZ_BUNDLES=true, it writes the bundle of every one of them from its
// draft file (`draft-<slug>.json`), its topics and the colours given for it.
// Without it, it checks that every committed bundle is still what its draft
// gives.
const isUpdate = process.env.UPDATE_QUIZ_BUNDLES === "true";
const TEMPORARY_QUIZ_DATA = "src/services/api/temporary-quiz-data";
const toDraftPath = (slug: string) =>
  resolve(`${TEMPORARY_QUIZ_DATA}/draft-${slug}.json`);
const toBundlePath = (slug: string) =>
  resolve(`${TEMPORARY_QUIZ_DATA}/quiz-bundle-${slug}.json`);

const MOCK_QUESTION_ID =
  /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-8[\da-f]{3}-[\da-f]{6}0{6}$/;

describe("toDraftQuizBundle", () => {
  describe("given a draft the editor could publish", () => {
    const draft = createReadySampleQuiz();
    const bundle = toDraftQuizBundle(draft, ["history"]);

    it("is a bundle the API takes", () => {
      expect(quizBundleSchema.safeParse(bundle).success).toBe(true);
    });

    it("names the project after the quiz, in its languages", () => {
      expect(bundle.project).toEqual({
        name: bundle.survey.title,
        defaultLanguage: bundle.survey.defaultLanguage,
        supportedLanguages: bundle.survey.supportedLanguages,
      });
    });

    it("keeps the draft's orientations, axes and modules in its order", () => {
      expect(bundle.survey.orientations.map(({ id }) => id)).toEqual(
        draft.orientations.map(({ id }) => id),
      );
      expect(bundle.axes.map(({ id }) => id)).toEqual(
        draft.axes.map(({ id }) => id),
      );
      expect(bundle.resultSections.map(({ type }) => type)).toEqual(
        draft.resultModules.map(({ type }) => type),
      );
    });

    it("gives every question an identifier the mock makes answer identifiers from", () => {
      expect(
        bundle.survey.questions.every(({ id }) => MOCK_QUESTION_ID.test(id)),
      ).toBe(true);
    });

    it("carries the tags it is given", () => {
      expect(bundle.tags).toEqual(["history"]);
    });

    it("gives an orientation the colour it is given, the others keep theirs", () => {
      const [first, ...others] = bundle.survey.orientations;
      const colored = toDraftQuizBundle(draft, [], {
        [first.type]: { [first.generalName.pl ?? ""]: 22 },
      }).survey.orientations;

      expect(colored[0].color).toBe("22");
      expect(colored.slice(1)).toEqual(others);
    });
  });

  describe("given a file that is not a draft", () => {
    it("throws", () => {
      expect(() => toDraftQuizBundle({ title: "Quiz" })).toThrow(
        /Not a quiz draft/,
      );
    });
  });

  describe("given a draft in a language the API does not have", () => {
    it("throws", () => {
      const draft = createReadySampleQuiz();

      expect(() =>
        toDraftQuizBundle({
          ...draft,
          languages: { default: "de", supported: ["de"] },
        }),
      ).toThrow(/Not a quiz the API takes/);
    });
  });

  describe.each(TEMPORARY_DRAFT_QUIZZES)(
    "given the draft of the mocked quiz %s",
    (slug) => {
      it("has its draft file", () => {
        expect(existsSync(toDraftPath(slug))).toBe(true);
      });

      const bundle = toDraftQuizBundle(
        JSON.parse(readFileSync(toDraftPath(slug), "utf8")),
        TEMPORARY_DRAFT_QUIZ_TAGS[slug],
        TEMPORARY_ORIENTATION_COLORS[slug],
      );

      if (isUpdate) {
        writeFileSync(
          toBundlePath(slug),
          `${JSON.stringify(bundle, null, 2)}\n`,
          "utf8",
        );
      }

      it("is the bundle the mock serves for it", () => {
        expect(JSON.parse(readFileSync(toBundlePath(slug), "utf8"))).toEqual(
          bundle,
        );
      });
    },
  );
});
