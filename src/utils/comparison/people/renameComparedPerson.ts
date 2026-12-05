import type { StoredComparison } from "@/types/comparison";

// The comparison with a person under the name the taker typed, trimmed. An
// empty name gives the person their default name back. The slot, and with it
// the tint, stays.
export const renameComparedPerson = (
  comparison: StoredComparison,
  resultId: string,
  name: string,
): StoredComparison => {
  const trimmed = name.trim();

  return {
    ...comparison,
    people: comparison.people.map((person) => {
      if (person.resultId !== resultId) return person;

      const renamed = { resultId: person.resultId, slot: person.slot };

      return trimmed ? { ...renamed, name: trimmed } : renamed;
    }),
  };
};
