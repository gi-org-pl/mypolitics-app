import { INSIGHT_COUNT } from "@/constants/comparison";
import type {
  ComparisonInsights,
  InsightOrientation,
  InsightQuestion,
} from "@/types/comparison";

// Where people agree most and differ most. The agreeing card takes the
// orientations with the smallest spread and the questions everyone answered
// the same, in the order of the quiz; the differing card the orientations
// with the largest spread and the questions furthest apart, neither with one
// where nobody differs. Each says how many questions in all fall on its side.
export const pickInsights = (
  orientations: readonly InsightOrientation[],
  questions: readonly InsightQuestion[],
): ComparisonInsights => {
  const bySpread = [...orientations].sort(
    (first, second) => first.spread - second.spread,
  );
  const same = questions.filter(({ spread }) => spread === 0);
  const different = questions
    .filter(({ spread }) => spread > 0)
    .sort((first, second) => second.spread - first.spread);

  return {
    agree: {
      orientations: bySpread.slice(0, INSIGHT_COUNT),
      questions: same.slice(0, INSIGHT_COUNT),
      count: same.length,
    },
    differ: {
      orientations: bySpread
        .filter(({ spread }) => spread > 0)
        .reverse()
        .slice(0, INSIGHT_COUNT),
      questions: different.slice(0, INSIGHT_COUNT),
      count: different.length,
    },
  };
};
