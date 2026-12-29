import type { ResultEntry } from "@/types/results";

// An axis the scene draws.
export interface PlayedAxis {
  id: string;
  title?: string; // the name of its group, over the bar as in the card
  label: string; // what the scene calls it
  start: ResultEntry;
  end: ResultEntry;
}
