import { useLingui } from "@lingui/react/macro";
import { AxisSelect } from "@/components/editor/AxisSelect/AxisSelect";
import { PencilButton } from "@/components/editor/PencilButton/PencilButton";
import { MODULE_ORIENTATIONS_LABELS } from "../ModuleSettingsPanel.constants";
import { ModuleAxesField } from "./ModuleAxesField/ModuleAxesField";
import { ModuleChoiceField } from "./ModuleChoiceField/ModuleChoiceField";
import type { ModuleFieldProps } from "./ModuleField.types";
import { ModuleMarkerField } from "./ModuleMarkerField/ModuleMarkerField";
import { ModuleOrientationSelect } from "./ModuleOrientationSelect/ModuleOrientationSelect";
import { ModuleOrientationsField } from "./ModuleOrientationsField/ModuleOrientationsField";
import { ModuleRowsField } from "./ModuleRowsField/ModuleRowsField";
import { ModuleTextField } from "./ModuleTextField/ModuleTextField";

// One field of a module's settings, by its id: the control that edits the
// key or the references it stands for.
export const ModuleField = ({
  field,
  module,
  lang,
  orientationGroups,
  axes,
  compassSettings,
  isPhone,
  onValueChange,
  onValueRemove,
  onOrientationsChange,
  onAxesChange,
  onEditAxes,
}: ModuleFieldProps) => {
  const { t, i18n } = useLingui();
  const orientationsLabel =
    MODULE_ORIENTATIONS_LABELS[
      module.type as keyof typeof MODULE_ORIENTATIONS_LABELS
    ];

  switch (field) {
    case "orientations": {
      return (
        <ModuleOrientationsField
          label={orientationsLabel ? i18n._(orientationsLabel) : t`Orientacje`}
          groups={orientationGroups}
          ids={module.orientationIds}
          isPhone={isPhone}
          onChange={onOrientationsChange}
        />
      );
    }
    case "orientation": {
      return (
        <ModuleOrientationSelect
          groups={orientationGroups}
          id={module.orientationIds[0]}
          onChange={(id) => onOrientationsChange([id])}
        />
      );
    }
    case "axis": {
      return (
        <AxisSelect
          label={t`Oś`}
          axes={axes}
          id={module.axisIds[0]}
          onChange={(id) => onAxesChange([id])}
        />
      );
    }
    case "axes": {
      return (
        <ModuleAxesField
          axes={axes}
          ids={module.axisIds}
          onChange={onAxesChange}
        />
      );
    }
    case "compass": {
      return compassSettings ?? null;
    }
    case "editAxes": {
      return (
        <PencilButton onClick={onEditAxes}>
          {module.type === "double_axis" ? t`Edytuj oś` : t`Edytuj osie`}
        </PencilButton>
      );
    }
    case "lowMatch":
    case "selection":
    case "groupBy":
    case "axisScale": {
      return (
        <ModuleChoiceField
          choiceKey={field}
          module={module}
          onChange={(value) => onValueChange(field, value)}
        />
      );
    }
    case "visibleRows": {
      return (
        <ModuleRowsField
          module={module}
          onChange={(rows) => onValueChange(field, rows)}
        />
      );
    }
    case "marker": {
      return (
        <ModuleMarkerField
          key={module.id}
          module={module}
          onChange={(value) => onValueChange(field, value)}
        />
      );
    }
    case "label.link":
    case "label.empty":
    case "description": {
      return (
        <ModuleTextField
          textKey={field}
          module={module}
          lang={lang}
          onChange={(value) =>
            value === undefined
              ? onValueRemove(field)
              : onValueChange(field, value)
          }
        />
      );
    }
  }
};
