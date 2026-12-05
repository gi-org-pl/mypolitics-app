import type { StoredComparison } from "@/types/comparison";

// The comparison without a person. The others keep their slots, so their
// letters and tints do not change; the letters go only once nobody is left.
export const removeComparedPerson = (
  comparison: StoredComparison,
  resultId: string,
): StoredComparison => {
  const people = comparison.people.filter(
    (person) => person.resultId !== resultId,
  );

  return {
    ...comparison,
    people,
    isLettered: comparison.isLettered && people.length > 0,
  };
};
