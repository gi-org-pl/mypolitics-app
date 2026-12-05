import type { ConsentScriptDefinition } from "../ConsentPreferences.types";

export interface ConsentCategoryToggleProps extends ConsentScriptDefinition {
  isOn: boolean;
  onChange: (isOn: boolean) => void;
}
