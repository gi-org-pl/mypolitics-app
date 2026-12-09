import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SettingsField } from "@/components/editor/SettingsField/SettingsField";

import { COMPASS_CORNERS } from "../CompassSettings.constants";
import type { CompassColorsFieldProps } from "./CompassColorsField.types";
import { CornerColorButton } from "./CornerColorButton/CornerColorButton";

// The quarter colours field: a colour button for each corner of the map, in reading
// order, in one row that wraps on a narrow panel. The row holds the
// palette a button opens, so that the palette lines up with its edge.
export const CompassColorsField = ({
  colors,
  isPhone = false,
  onChange,
}: CompassColorsFieldProps) => {
  const { i18n, t } = useLingui();
  const labelId = useId();

  return (
    <SettingsField label={t`Kolory ćwiartek`} labelId={labelId}>
      <div
        role="group"
        aria-labelledby={labelId}
        className="relative flex flex-wrap gap-x-3 gap-y-2"
      >
        {COMPASS_CORNERS.map(({ key, name }) => (
          <CornerColorButton
            key={key}
            name={i18n._(name)}
            color={colors[key]}
            isPhone={isPhone}
            onPick={(color) => onChange(key, color)}
          />
        ))}
      </div>
    </SettingsField>
  );
};
