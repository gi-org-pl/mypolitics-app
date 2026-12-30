import type { Page } from "@playwright/test";

import { mockAuthApi } from "../account/mockAuthApi";
import {
  mockSurveyApi,
  type OrientationScore,
  type SentAnswer,
  type SurveyApiMock,
} from "./mockSurveyApi";
import {
  europeanElectionSectionsFixture,
  europeanElectionSurveyFixture,
} from "./survey-european-election.fixture";

const { orientations, questions } = europeanElectionSurveyFixture;

// The scores the API counts for the answers of a result: an answer gives its
// weight to every orientation it lists, out of the most any answer to that
// question could give it.
const scoreAnswers = (answers: SentAnswer[]): OrientationScore[] =>
  orientations.map(({ id }) => {
    let points = 0;
    let maxPossible = 0;

    for (const { questionId, answerId } of answers) {
      const options =
        questions
          .find((question) => question.id === questionId)
          ?.possibleAnswers.filter((answer) =>
            answer.orientationIds.includes(id),
          ) ?? [];

      points += options.find((answer) => answer.id === answerId)?.weight ?? 0;
      maxPossible += Math.max(0, ...options.map(({ weight }) => weight));
    }

    return { id, points, maxPossible };
  });

// Stands in for the API that has the European election quiz, for a visitor
// who is signed out: a result handed in is scored, as the API does it. The quiz
// carries the given tags.
export const mockEuropeanElectionApi = async (
  page: Page,
  tags: string[] = [],
): Promise<SurveyApiMock> => {
  const mock = await mockSurveyApi(
    page,
    { ...europeanElectionSurveyFixture, tags },
    europeanElectionSectionsFixture,
    scoreAnswers,
  );

  await mockAuthApi(page);

  return mock;
};
