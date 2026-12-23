import type { Survey } from "@/types/survey";

// What a quiz that checks knowledge scores at most: the right answers, and the
// wrong ones where they are counted too.
const MAX_SCORED = 2;

// Whether the quiz checks knowledge: every question has one right answer. No
// field of a quiz says so; its scores do. One orientation, and only one, is
// what exactly one answer of every question scores for. The ends of an axis of
// opinions never single one out: the answers score for both sides alike.
export const isKnowledgeQuiz = ({
  questions,
}: Pick<Survey, "questions">): boolean => {
  const scoredByQuestion = questions.map(({ possibleAnswers }) =>
    possibleAnswers.flatMap(({ weight, orientationIds }) =>
      weight > 0 ? [...new Set(orientationIds)] : [],
    ),
  );
  const scoredIds = [...new Set(scoredByQuestion.flat())];
  const rightIds = scoredIds.filter((id) =>
    scoredByQuestion.every(
      (scored) => scored.filter((scoredId) => scoredId === id).length === 1,
    ),
  );

  return scoredIds.length <= MAX_SCORED && rightIds.length === 1;
};
