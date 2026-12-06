import type { ModuleSettingsFieldId } from "../ModuleSettingsPanel.constants";
import type { ModuleSettingsPanelProps } from "../ModuleSettingsPanel.types";

export interface ModuleFieldProps
  extends Omit<ModuleSettingsPanelProps, "onDelete" | "onClose"> {
  field: ModuleSettingsFieldId;
  isPhone: boolean; // the pickers open as sheets
}
