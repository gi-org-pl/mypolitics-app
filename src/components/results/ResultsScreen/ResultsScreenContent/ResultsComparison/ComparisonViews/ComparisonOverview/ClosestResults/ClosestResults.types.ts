import type { DrawnPerson } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";
import type { ResultEntry } from "@/types/results";

// A person of the comparison and the result their header names: the
// orientation they are closest to, with how close. Absent entry = their
// header names none.
export interface ClosestPerson {
  person: DrawnPerson;
  entry?: ResultEntry;
}

// One orientation and everyone who is closest to it, each with how close.
// Absent orientation = the people whose header names none.
export interface ClosestGroup {
  orientation?: Orientation;
  people: { person: DrawnPerson; value?: number }[];
}

export interface ClosestResultsProps {
  people: ClosestPerson[]; // everyone of the comparison with a result, the taker first
}
