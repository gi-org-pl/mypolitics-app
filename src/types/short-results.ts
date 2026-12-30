import type { AxisScale } from "@/types/axis";
import type { Orientation } from "@/types/orientation";
import type {
  HeaderResult,
  ResolvedModule,
  ResultEntry,
} from "@/types/results";

// Who the result says the taker is. `result` is null when the quiz names
// somebody but nothing matches.
export interface ShortResultsIdentity {
  result: HeaderResult | null;
}

// One bar of the card: an axis between two orientations, or the value of a
// single one, which has no end.
export interface ShortResultsAxis {
  id: string;
  name?: string; // what the axis measures. Absent = its lead says it all
  start: ResultEntry;
  end?: ResultEntry;
  lead: Orientation | null; // null = the two sides are equal
  marker: number | false;
  scale?: AxisScale; // of a bar with two sides, default proportional
}

// What the short results card is filled with, slot by slot, in the order the
// card draws them. Every slot is read from the result modules the quiz has; a
// slot no module fills is absent or empty, and the card leaves no gap for it.
export interface ShortResults {
  identity?: ShortResultsIdentity;
  position?: Extract<ResolvedModule, { type: "nolan_chart" }>;
  axes: ShortResultsAxis[];
  matches: ResultEntry[];
  traits: Orientation[];
}
