import type {
  ResultModuleDraft,
  ResultModuleDraftValue,
} from "@/types/quiz-draft";

// An axis of the quiz as the compass settings offer it.
export interface CompassSettingsAxis {
  id: string;
  name: string; // in the language the editor edits
  kind: string; // "compass_x", "compass_y", "regular", ...
}

// The axes a compass shows: the horizontal one (X) and the vertical one (Y).
export interface CompassAxisIds {
  x?: string;
  y?: string;
}

export interface CompassSettingsProps {
  module: ResultModuleDraft; // a module of type nolan_chart
  lang: string; // the language the editor edits: the names are read and written in it
  axes: readonly CompassSettingsAxis[]; // the quiz's axes, in their order
  onValueChange: (key: string, value: ResultModuleDraftValue) => void; // only values the key table takes
  onValueRemove: (key: string) => void; // the compass reads the key's default again
  onAxesChange: (ids: string[]) => void; // the module's whole new list
}
