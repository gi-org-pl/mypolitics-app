import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { quizBundleSchema } from "@/services/api/schemas/quizBundle";
import { toMockedQuiz } from "@/services/api/utils/mock/toMockedQuiz";
import { toMockId } from "@/services/api/utils/mock/toMockId";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import { SurveyLoadStatus } from "@/types/survey";
import { getOfferedOrientations } from "@/utils/comparison/getOfferedOrientations";
import { getOrientationScores } from "@/utils/comparison/orientation/getOrientationScores";
import { getRunningState } from "@/utils/running-state/getRunningState";

import { IDENTITY_SLUG } from "./result-modules.fixtures";

const LEGACY_ID_LENGTH = 24;

// An identifier of the form the old site used.
const toLegacyId = (index: number) =>
  String(index).padStart(LEGACY_ID_LENGTH, "0");

// The identity quiz of the committed bundle, as the app reads it once it is
// uploaded. The mock makes the identifiers of the answers from the ones the
// questions had on the old site, so the questions are given such ones.
const readIdentityQuiz = () => {
  const bundle = quizBundleSchema.parse(
    JSON.parse(
      readFileSync(
        resolve(
          `src/services/api/temporary-quiz-data/quiz-bundle-${IDENTITY_SLUG}.json`,
        ),
        "utf8",
      ),
    ),
  );
  const questions = bundle.survey.questions.map((question, index) => ({
    ...question,
    id: toMockId(toLegacyId(index)),
  }));
  const { survey, sections, surveyId } = toMockedQuiz(
    { ...bundle, survey: { ...bundle.survey, questions } },
    toLegacyId(questions.length),
  );
  const read = readSurvey(survey, sections, surveyId, "pl");

  if (read.status !== SurveyLoadStatus.Ready) throw new Error("not read");

  return read.survey;
};

const DECENTRALISATION = "4daf4e78-cdf8-4b59-b369-040c645ef121";
const CENTRALISATION = "4f912cfe-9eb5-44e2-ad28-ad8b362d9eea";
const AXIS = "21103775-2988-41a6-97e8-d6e955d915d6";

// The strong and the partial answer in favour of each end of the axis, by
// the places of their questions and their own places, both from 0. The first
// answer of the fourth question is a taker who feels a citizen of their
// region first.
const CENTRALIST_ANSWERS = [
  [43, 0, 1],
  [44, 3, 2],
  [45, 0, 1],
  [46, 3, 2],
  [47, 3, 2],
  [48, 0, 1],
];
const DECENTRALIST_ANSWERS = [
  [3, 0],
  [43, 3, 2],
  [44, 0, 1],
  [45, 3, 2],
  [46, 0, 1],
  [47, 0, 1],
  [48, 3, 2],
];

describe("TEMPORARY_API_QUIZ_OVERRIDES", () => {
  describe("given the bundle of the identity quiz", () => {
    const survey = readIdentityQuiz();

    it.each([
      ["centralisation", CENTRALISATION, CENTRALIST_ANSWERS],
      ["decentralisation", DECENTRALISATION, DECENTRALIST_ANSWERS],
    ])(
      "gives points to %s only for the answers in favour of it",
      (_, orientationId, answers) => {
        const places = survey.questions.flatMap(
          ({ possibleAnswers }, question) =>
            possibleAnswers.flatMap(({ orientationIds }, answer) =>
              orientationIds.includes(orientationId)
                ? [`${question} ${answer}`]
                : [],
            ),
        );

        expect(places).toEqual(
          answers.flatMap(([question, ...own]) =>
            [...own].sort().map((answer) => `${question} ${answer}`),
          ),
        );
      },
    );

    it.each([
      ["centralisation", CENTRALIST_ANSWERS, 0, 100, "end"],
      ["decentralisation", DECENTRALIST_ANSWERS, 100, 0, "start"],
    ])(
      "puts a taker strongly in favour of %s at its end of the axis",
      (_, answers, start, end, leadingSide) => {
        const strong = new Map(
          answers.map(([question, answer]) => [question, answer] as const),
        );
        const state = getRunningState(survey, {
          entries: survey.questions.map(({ id, possibleAnswers }, index) => ({
            questionId: id,
            answerId: possibleAnswers[strong.get(index) ?? -1]?.id,
          })),
          prioritizedCategoryIds: [],
          checkpointRecord: { cardsShown: [], timeSamples: [] },
        });

        expect(state?.axes.find(({ id }) => id === AXIS)).toMatchObject({
          kind: "two-sided",
          start: { orientation: { name: "Decentralizacja" }, value: start },
          end: { orientation: { name: "Centralizacja" }, value: end },
          lean: 100,
          leadingSide,
        });
      },
    );

    it("gives every identity a taker can compare with a value on both sides of the axis", () => {
      const identities = getOfferedOrientations(survey);

      expect(identities).toHaveLength(15);

      for (const { id } of identities) {
        const scores = getOrientationScores(survey, id);

        expect(scores[DECENTRALISATION]?.maximum).toBeGreaterThan(0);
        expect(scores[CENTRALISATION]?.maximum).toBeGreaterThan(0);
      }
    });
  });
});
