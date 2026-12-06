import {
  ComparisonMode,
  type LinkedPerson,
  type StoredComparison,
} from "@/types/comparison";

// A comparison opened from a link by someone who is not in it: everyone of
// the link, in its order, each in the slot of their place - the letter A is
// the first's - under the name the link gives them, and told apart by
// letters however many they are.
export const createLinkedComparison = (
  people: readonly LinkedPerson[],
): StoredComparison => ({
  mode: ComparisonMode.Friend,
  people: people.map(({ resultId, name }, slot) => ({
    resultId: resultId.toLowerCase(),
    slot,
    ...(name && { name }),
  })),
  isLettered: true,
});
