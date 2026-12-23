import { CompassSettings } from "@/components/editor/CompassSettings/CompassSettings";
import { ModuleSettingsPanel } from "@/components/editor/ModuleSettingsPanel/ModuleSettingsPanel";

import type { ResultsModuleSettingsProps } from "./ResultsModuleSettings.types";
import { useModuleSettings } from "./utils/useModuleSettings";

// The settings of the module whose gear was pressed, connected to the
// draft: every field writes through the draft operations, a compass gets
// its own settings in the panel's slot, the axis buttons open the drawer,
// and deleting the module closes its settings.
export const ResultsModuleSettings = ({
  module,
  onEditAxes,
  onDelete,
  onClose,
}: ResultsModuleSettingsProps) => {
  const settings = useModuleSettings(module.id);

  return (
    <ModuleSettingsPanel
      module={module}
      lang={settings.lang}
      orientationGroups={settings.orientationGroups}
      axes={settings.axes}
      compassSettings={
        module.type === "nolan_chart" && (
          <CompassSettings
            module={module}
            lang={settings.lang}
            axes={settings.axes}
            onValueChange={settings.setValue}
            onValueRemove={settings.removeValue}
            onAxesChange={settings.setAxes}
          />
        )
      }
      onValueChange={settings.setValue}
      onValueRemove={settings.removeValue}
      onOrientationsChange={settings.setOrientations}
      onAxesChange={settings.setAxes}
      onEditAxes={onEditAxes}
      onDelete={() => {
        onDelete();
        settings.remove();
        onClose();
      }}
      onClose={onClose}
    />
  );
};
