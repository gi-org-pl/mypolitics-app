import type { ReactNode } from "react";

import type { OrientationGroup } from "@/types/orientation";
import type {
  ResultModuleDraft,
  ResultModuleDraftValue,
} from "@/types/quiz-draft";

// An axis of the quiz as the settings offer it.
export interface ModuleSettingsAxis {
  id: string;
  name: string; // in the language the editor edits
}

export interface ModuleSettingsPanelProps {
  module: ResultModuleDraft;
  lang: string; // the language the editor edits: the texts are read and written in it
  orientationGroups: readonly OrientationGroup[]; // the quiz's orientations, by kind
  axes: readonly ModuleSettingsAxis[]; // the quiz's axes, in their order
  compassSettings?: ReactNode; // the compass's own settings (axes, colours, names), over its description
  onValueChange: (key: string, value: ResultModuleDraftValue) => void; // only values the key table takes
  onValueRemove: (key: string) => void; // the module reads the key's default again
  onOrientationsChange: (ids: string[]) => void; // the module's whole new list
  onAxesChange: (ids: string[]) => void; // the module's whole new list
  onEditAxes: () => void; // "Edytuj oś" / "Edytuj osie": the axis drawer
  onDelete: () => void; // confirmed with the shared slider
  onClose: () => void; // the cross and Escape; on a phone also a press on the dimmed editor
}
