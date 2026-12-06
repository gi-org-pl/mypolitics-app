import type { ClosestGroup, ClosestPerson } from "../ClosestResults.types";

// The people of a comparison by the orientation they are closest to: one
// group per orientation, the largest first and, between groups of the same
// size, in the order of their first person - the taker's first. The people
// whose header names no orientation come last, together.
export const toClosestGroups = (people: ClosestPerson[]): ClosestGroup[] => {
  const named = new Map<string, ClosestGroup>();
  const unnamed: ClosestGroup = { people: [] };

  for (const { person, entry } of people) {
    if (!entry) {
      unnamed.people.push({ person });
      continue;
    }

    const group = named.get(entry.orientation.id) ?? {
      orientation: entry.orientation,
      people: [],
    };

    group.people.push({ person, value: entry.value });
    named.set(entry.orientation.id, group);
  }

  const groups = [...named.values()].sort(
    (first, second) => second.people.length - first.people.length,
  );

  return unnamed.people.length > 0 ? [...groups, unnamed] : groups;
};
