import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { getOrientationAnswers } from "@/utils/module-scene/answers/getOrientationAnswers";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";
import { getResultQuestions } from "@/utils/result-modules/getResultQuestions";
import { toSingleLine } from "@/utils/text/toSingleLine";

import type { TraitView } from "../TraitsScene.types";
import { isFullAnswer } from "./isFullAnswer";

const getFullShare = ({ parts }: TraitView): number =>
  parts.length > 0 ? parts.filter(isFullAnswer).length / parts.length : 0;

const getFilledShare = ({ shares }: TraitView): number =>
  shares.reduce((sum, share) => sum + share, 0) / shares.length;

// The traits of a module, the ones the result has first, then the ones that
// were the closest. Each has the questions it was counted from, or, for a
// result without answers, its score alone.
export const getTraitViews = (
  { traits, earnedIds = [] }: ResolvedModuleOf<"traits">,
  source: ResultSource | null,
  unnamed: string, // the name of a trait that has none
): TraitView[] => {
  const questions = source?.result.answers.length
    ? getResultQuestions(source.survey, source.result.answers)
    : [];

  return traits
    .map((trait): TraitView => {
      const isEarned = earnedIds.includes(trait.id);
      const answers = source
        ? getOrientationAnswers(
            source.survey,
            questions,
            trait.id,
            source.result.prioritizedCategoryIds,
          )
        : [];
      const parts = [
        ...answers.filter((answer) => !isFullAnswer(answer)),
        ...answers.filter(isFullAnswer),
      ];
      const score = source?.result.scores[trait.id];
      const totals = parts.length > 0 ? parts : [score ?? null];

      return {
        orientation: { ...trait, name: toSingleLine(trait.name) || unnamed },
        isEarned,
        parts,
        shares: totals.map((total) =>
          total?.maximum ? total.points / total.maximum : Number(isEarned),
        ),
      };
    })
    .sort(
      (first, second) =>
        Number(second.isEarned) - Number(first.isEarned) ||
        getFullShare(second) - getFullShare(first) ||
        getFilledShare(second) - getFilledShare(first),
    );
};
