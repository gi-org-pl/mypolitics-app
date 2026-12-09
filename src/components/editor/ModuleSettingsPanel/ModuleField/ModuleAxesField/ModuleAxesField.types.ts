import type { ModuleSettingsAxis } from "../../ModuleSettingsPanel.types";

export interface ModuleAxesFieldProps {
  axes: readonly ModuleSettingsAxis[]; // every axis of the quiz
  ids: readonly string[]; // the ones the module shows, in its order
  onChange: (ids: string[]) => void; // the module's whole new list
}
