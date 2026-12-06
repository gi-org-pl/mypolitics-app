import type { ModuleSettingsAxis } from "../../ModuleSettingsPanel.types";

export interface ModuleAxisSelectProps {
  axes: readonly ModuleSettingsAxis[]; // every axis of the quiz
  id?: string; // the one the module shows
  onChange: (id: string) => void;
}
