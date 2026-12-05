import type { PlanePoint } from "@/types/compass";
import type { ResultAnswer } from "@/types/results";
import { getResultQuestions } from "@/utils/result-modules/getResultQuestions";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";

import { getChoiceContributions } from "./getChoiceContributions";

// Takers of the identity quiz for the tests of the region, built from what
// each answer gives the compass: the answer that leans the most towards a
// corner, on every compass question or only on some.

const ALL_SKIPPED = getChoiceContributions(
  identityQuiz,
  getResultQuestions(identityQuiz, []),
  [],
);

if (!ALL_SKIPPED) throw new Error("The identity quiz has a compass.");

const CONTRIBUTIONS = ALL_SKIPPED;

// How far an answer leans along each axis, as a share of what the question
// can give that axis.
const getLean = (questionIndex: number, answerIndex: number): PlanePoint => {
  const contribution = CONTRIBUTIONS[questionIndex];

  if (!contribution) return { x: 0, y: 0 };

  const [hStart, hEnd, vStart, vEnd] = contribution.answers[answerIndex];
  const [hStartMax, hEndMax, vStartMax, vEndMax] = contribution.skipped;
  const horizontalMax = hStartMax.maximum + hEndMax.maximum || 1;
  const verticalMax = vStartMax.maximum + vEndMax.maximum || 1;

  return {
    x: (hEnd.points - hStart.points) / horizontalMax,
    y: (vEnd.points - vStart.points) / verticalMax,
  };
};

const getLeaningAnswer = (questionIndex: number, target: PlanePoint) => {
  const { possibleAnswers } = identityQuiz.questions[questionIndex];
  let best = 0;
  let bestScore = Number.NEGATIVE_INFINITY;

  possibleAnswers.forEach((_, answerIndex) => {
    const lean = getLean(questionIndex, answerIndex);
    const score = lean.x * target.x + lean.y * target.y;

    if (score > bestScore) {
      best = answerIndex;
      bestScore = score;
    }
  });

  return possibleAnswers[best].id;
};

const feedsHorizontal = (questionIndex: number): boolean => {
  const skipped = CONTRIBUTIONS[questionIndex]?.skipped;

  return Boolean(skipped && skipped[0].maximum + skipped[1].maximum > 0);
};

// The answers of a taker who leans towards the target on every compass
// question - or, with `alternate`, towards it and away from it in turn - and
// answers every other question with its first answer.
const createAnswers = (
  target: PlanePoint,
  { alternate = false } = {},
): ResultAnswer[] => {
  let compassIndex = 0;

  return identityQuiz.questions.map((question, questionIndex) => {
    if (!CONTRIBUTIONS[questionIndex]) {
      return {
        questionId: question.id,
        answerId: question.possibleAnswers[0].id,
      };
    }

    const away = alternate && compassIndex % 2 === 1;

    compassIndex += 1;

    return {
      questionId: question.id,
      answerId: getLeaningAnswer(
        questionIndex,
        away ? { x: -target.x, y: -target.y } : target,
      ),
    };
  });
};

// Leans towards the bottom left on every compass question.
export const CONSISTENT_ANSWERS = createAnswers({ x: -1, y: -1 });

// Leans towards the bottom left and the top right in turn.
export const CONTRADICTORY_ANSWERS = createAnswers(
  { x: -1, y: -1 },
  { alternate: true },
);

// Leans towards the bottom right on the first 4 questions of the horizontal
// axis and the first 6 of the vertical one only; every other compass
// question is skipped.
export const FEW_COMPASS_ANSWERS: ResultAnswer[] = (() => {
  const leaning = createAnswers({ x: 1, y: -1 });
  let horizontal = 0;
  let vertical = 0;

  return leaning.filter((_, questionIndex) => {
    if (!CONTRIBUTIONS[questionIndex]) return true;

    if (feedsHorizontal(questionIndex)) {
      horizontal += 1;

      return horizontal <= 4;
    }

    vertical += 1;

    return vertical <= 6;
  });
})();

export const toDoneQuestions = (answers: ResultAnswer[]) =>
  getResultQuestions(identityQuiz, answers);
