import type { Orientation } from "@/types/orientation";
import type { RankedComparison, ResultModuleLowMatch } from "@/types/results";

export interface ArchetypeEntry {
  orientation: Orientation;
  match?: number;
}

export interface ArchetypeProps {
  title?: string;
  archetypes: ArchetypeEntry[];
  // What the card does with a leader below a partial match: it says that
  // nothing matches, or names the leader with its match and its descriptions.
  // Absent = named from a weak match up.
  lowMatch?: ResultModuleLowMatch;
  comparison?: RankedComparison;
  comparisons?: RankedComparison[]; // every other of a group, each a marker on the bars
  onStatsClick?: () => void;
  onInfoClick?: () => void;
}

export type ArchetypeView = "summary" | "description" | "ranking";

export type ArchetypeOpenableView = Exclude<ArchetypeView, "summary">;

export interface ArchetypeRanking {
  leader: ArchetypeEntry | null;
  rest: ArchetypeEntry[];
  // Whether the leader has a match of its own. A match that is absent is
  // read as zero, and then nobody leads: the first archetype only stands
  // first.
  isLeaderScored: boolean;
}

export interface ArchetypeContent {
  isMatched: boolean;
  shortDescription: string;
  fullDescription: string;
  ranking: ArchetypeEntry[];
  hasDescription: boolean;
  hasRanking: boolean;
}
