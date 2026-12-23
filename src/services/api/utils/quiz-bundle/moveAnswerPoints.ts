import type { ApiQuizExportSurvey } from "@/services/api/schemas/apiQuizExport";
import type { AnswerPointsMove } from "@/types/quiz-mock";

type ExportQuestion = ApiQuizExportSurvey["questions"][number];

// The questions of an export with the points of the answers named moved from
// one orientation to another: the new one takes the place of the old one, and
// the weight and the other orientations of the answer stay. An answer the
// quiz does not have, one that does not feed the old orientation and one that
// feeds the new one already throw: the export must not change under a
// correction unnoticed.
export const moveAnswerPoints = (
  questions: readonly ExportQuestion[],
  moves: readonly AnswerPointsMove[],
): ExportQuestion[] => {
  const answers = new Map(
    questions.flatMap(({ possibleAnswers }) =>
      possibleAnswers.map(
        ({ id, orientationIds }) => [id, orientationIds] as const,
      ),
    ),
  );

  for (const { from, to, answerIds } of moves) {
    for (const answerId of answerIds) {
      const orientationIds = answers.get(answerId);

      if (!orientationIds) {
        throw new Error(`No answer ${answerId} to move the points of`);
      }
      if (!orientationIds.includes(from) || orientationIds.includes(to)) {
        throw new Error(`The answer ${answerId} has no points to move`);
      }

      answers.set(
        answerId,
        orientationIds.map((id) => (id === from ? to : id)),
      );
    }
  }

  return questions.map((question) => ({
    ...question,
    possibleAnswers: question.possibleAnswers.map((answer) => ({
      ...answer,
      orientationIds: answers.get(answer.id) ?? answer.orientationIds,
    })),
  }));
};
