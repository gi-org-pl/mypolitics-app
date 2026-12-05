import type { ConsentSettingsCategoryDefinition } from "../ConsentSettingsForm.types";

export interface ConsentSettingsCategoryProps
  extends ConsentSettingsCategoryDefinition {
  // The names of the third-party scripts the category lets in.
  scripts: string[];
  // A required category is always on and cannot be switched.
  isRequired: boolean;
  isOn: boolean;
  onChange: (isOn: boolean) => void;
}
