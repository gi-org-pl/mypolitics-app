import type { InsightAnswer, InsightQuestion } from "@/types/comparison";
import type { SurveyPossibleAnswer, SurveyQuestion } from "@/types/survey";
import { getAnswerDistance } from "@/utils/comparison/difference/getAnswerDistance";
import { getGroupSplit } from "@/utils/comparison/difference/getGroupSplit";
import { isNumber } from "@/utils/number/isNumber";

// A question as the cards show it, from the answers of each person in the
// order of the comparison (an orientation may have several): each answer
// with who chose it, and how far apart the answers are - for two people the
// distance between them, for a group the spread of its answers. Nothing when
// someone has no answer to it.
export const toInsightQuestion = (
  question: SurveyQuestion,
  answers: readonly (readonly SurveyPossibleAnswer[])[],
): InsightQuestion | undefined => {
  if (answers.some((personAnswers) => personAnswers.length === 0)) {
    return undefined;
  }

  const spread =
    answers.length === 2
      ? getAnswerDistance(question, answers[0][0], answers[1])
      : getGroupSplit(
          question,
          answers.map(([first]) => first),
        ).spread;

  if (!isNumber(spread)) return undefined;

  const grouped = new Map<string, InsightAnswer>();

  answers.forEach((personAnswers, person) => {
    for (const answer of personAnswers) {
      const group = grouped.get(answer.id) ?? { answer, people: [] };

      grouped.set(answer.id, { ...group, people: [...group.people, person] });
    }
  });

  return { question, answers: [...grouped.values()], spread };
};
