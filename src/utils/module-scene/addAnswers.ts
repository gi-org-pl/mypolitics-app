import { OWN_VALUE_WEIGHT } from "@/constants/module-scene";

// The percent of an orientation after sample answers, by the rule of the
// results: the points it got out of the most it could get. The person's own
// percent counts as the earlier questions of the quiz (OWN_VALUE_WEIGHT of
// them); each share is what part of its points one more question gave.
export const addAnswers = (own: number, shares: readonly number[]): number =>
  Math.round(
    (own * OWN_VALUE_WEIGHT +
      shares.reduce((sum, share) => sum + share * 100, 0)) /
      (OWN_VALUE_WEIGHT + shares.length),
  );
