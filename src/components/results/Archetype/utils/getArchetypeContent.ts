import type { ResultModuleLowMatch } from "@/types/results";
import { isNamedMatch } from "@/utils/results/isNamedMatch";

import type { ArchetypeContent, ArchetypeEntry } from "../Archetype.types";
import { toDescription } from "./toDescription";

// What the card shows around its leader. The leader is named - "matched" -
// from the match the card is set to, and only with a match of its own: with
// every match absent nobody leads, and the card names nobody, as the header
// does. A leader that is not named has no descriptions and stands in the ranking with the others.
export const getArchetypeContent = (
  leader: ArchetypeEntry | null,
  rest: ArchetypeEntry[],
  lowMatch?: ResultModuleLowMatch,
  isLeaderScored = true,
): ArchetypeContent => {
  const isMatched =
    leader !== null &&
    isLeaderScored &&
    isNamedMatch(leader.match ?? 0, lowMatch);
  const shortDescription = isMatched
    ? toDescription(leader.orientation?.description)
    : "";
  const fullDescription = isMatched
    ? toDescription(leader.orientation?.fullDescription)
    : "";

  return {
    isMatched,
    shortDescription,
    fullDescription,
    ranking: leader && !isMatched ? [leader, ...rest] : rest,
    hasDescription:
      fullDescription !== "" && fullDescription !== shortDescription,
    hasRanking: rest.length > 0,
  };
};
