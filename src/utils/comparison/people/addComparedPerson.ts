import { MAX_COMPARED_PEOPLE } from "@/constants/comparison";
import type { StoredComparison } from "@/types/comparison";
import { isResultId } from "@/utils/results/isResultId";

// The comparison with one more person, at the end of the order of adding and
// in the first slot nobody holds - the slot of someone removed is given
// again. Once there are two, friends are told apart by letters. Nothing
// changes for a text that is not a result identifier, for someone already in
// the comparison, or when it has `limit` people already.
export const addComparedPerson = (
  comparison: StoredComparison,
  resultId: string,
  limit: number,
): StoredComparison => {
  const id = resultId.trim().toLowerCase();
  const { people } = comparison;

  if (
    !isResultId(id) ||
    people.length >= Math.min(limit, MAX_COMPARED_PEOPLE) ||
    people.some((person) => person.resultId === id)
  ) {
    return comparison;
  }

  const takenSlots = new Set(people.map(({ slot }) => slot));
  let slot = 0;

  while (takenSlots.has(slot)) slot += 1;

  return {
    ...comparison,
    people: [...people, { resultId: id, slot }],
    isLettered: comparison.isLettered || people.length > 0,
  };
};
