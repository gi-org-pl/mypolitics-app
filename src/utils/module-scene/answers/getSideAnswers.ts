import type { OrientationAnswer, PoleSide } from "@/types/module-scene";
import type { ResolvedAxis } from "@/types/results";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";

import { getSourceAnswers } from "./getSourceAnswers";

// The answers behind one side of an axis. The percent of a side counts every
// orientation the quiz puts on it, so the answers do too: what a question
// gave to several of them is added up. The ones that gave the most are first.
export const getSideAnswers = (
  source: ResultSource | null,
  axis: ResolvedAxis,
  side: PoleSide,
): OrientationAnswer[] => {
  const drawn = source?.survey.axes.find(({ id }) => id === axis.id);
  const sideIds =
    side === "start"
      ? drawn?.negativeOrientationIds
      : drawn?.positiveOrientationIds;
  const byQuestion = new Map<string, OrientationAnswer>();

  for (const id of sideIds?.length ? sideIds : [axis[side].orientation.id])
    for (const answer of getSourceAnswers(source, id)) {
      const known = byQuestion.get(answer.questionId);

      byQuestion.set(
        answer.questionId,
        known
          ? {
              ...known,
              points: known.points + answer.points,
              maximum: known.maximum + answer.maximum,
            }
          : answer,
      );
    }

  return [...byQuestion.values()].sort(
    (first, second) => second.points - first.points,
  );
};
