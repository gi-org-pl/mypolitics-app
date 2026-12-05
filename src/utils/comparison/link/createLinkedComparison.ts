import { ComparisonMode, type StoredComparison } from "@/types/comparison";

// A comparison opened from a link by someone who is not in it: everyone of
// the link, in its order, each in the slot of their place - the letter A is
// the first's - and told apart by letters however many they are.
export const createLinkedComparison = (
  ids: readonly string[],
): StoredComparison => ({
  mode: ComparisonMode.Friend,
  people: ids.map((resultId, slot) => ({
    resultId: resultId.toLowerCase(),
    slot,
  })),
  isLettered: true,
});
