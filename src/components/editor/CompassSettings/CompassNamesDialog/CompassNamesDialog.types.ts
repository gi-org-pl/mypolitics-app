import type { ResultModuleDraft } from "@/types/quiz-draft";
import type { NolanQuadrantKey } from "@/types/results";

// The level a name stands for: a position away from the centre, then one at
// the edge of the map.
export type CompassNameLevel = "moderate" | "extreme";

// A name to write: the key and the texts it holds in every language, or no
// texts when the name is emptied in every language (the key is taken out).
export interface CompassNameChange {
  key: string;
  value?: Record<string, string>;
}

export interface CompassNamesDialogProps {
  module: ResultModuleDraft; // a module of type nolan_chart
  lang: string; // the names are read and written in it
  colors: Record<NolanQuadrantKey, string>; // the corners' colours now
  axisNames: { horizontal?: string; vertical?: string }; // the names of the axes it shows
  isPhone?: boolean; // the whole screen instead of a dialog over the editor
  onSave: (changes: CompassNameChange[]) => void; // the names that changed
  onClose: () => void; // the cross, the cancel button and Escape: nothing is written
}
