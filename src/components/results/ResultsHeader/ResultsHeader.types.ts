import type { Orientation } from "@/types/orientation";
import type { ResultModuleLowMatch } from "@/types/results";
import type { MatchBand } from "@/utils/results/getMatchBand";

export type ResultsTab = "results" | "comparison";

export type ResultsHeadingLevel = 1 | 2 | 3;

// ash: the band across the top of a result. white: a block of its own on an
// ash surface.
export type ResultsHeaderSurface = "ash" | "white";

export interface ResultsHeaderProps {
  orientation?: Orientation;
  confidence?: number;
  linkLabel?: string;
  // What the header does with an orientation below a partial match: it says
  // that nothing matches, or names the orientation with its confidence.
  // Absent = named from a weak match up.
  lowMatch?: ResultModuleLowMatch;
  // What it says under an orientation it names below a partial match.
  lowMatchLabel?: string;
  // The level of the heading that names the result: 1 on the result's own
  // page, lower where the header stands under another page's heading.
  headingLevel?: ResultsHeadingLevel;
  surface?: ResultsHeaderSurface;
  // The tabs of the result and the comparison; without them (the editor's
  // module canvas) the header has no tabs.
  activeTab?: ResultsTab;
  onTabChange?: (tab: ResultsTab) => void;
}

// The band of a result the header names. It is "none" only for an orientation
// named below a partial match.
export type ResultsHeaderBand = MatchBand;

export interface ResultsHeaderSafeLink {
  href: string;
  label: string;
}
