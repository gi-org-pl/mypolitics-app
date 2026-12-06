import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import { AxisSelect } from "@/components/editor/AxisSelect/AxisSelect";
import { PencilButton } from "@/components/editor/PencilButton/PencilButton";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { COLOR_KEY_PREFIX } from "@/constants/results";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";

import { CompassColorsField } from "./CompassColorsField/CompassColorsField";
import { CompassNamesDialog } from "./CompassNamesDialog/CompassNamesDialog";
import { COMPASS_AXIS_KINDS } from "./CompassSettings.constants";
import type {
  CompassAxisIds,
  CompassSettingsProps,
} from "./CompassSettings.types";
import { getCompassAxisChoices } from "./utils/getCompassAxisChoices";
import { readCompassAxisIds } from "./utils/readCompassAxisIds";
import { readCornerColors } from "./utils/readCornerColors";
import { toCompassAxisIds } from "./utils/toCompassAxisIds";

// The compass's own settings, in the module's settings panel over the axis
// button and the description: the X and the Y axis, each a select of the
// quiz's compass axes of its kind (an axis on one side is never offered for
// the other, and a list with the same axis on both is refused), the quarter
// colours, and the button that opens the names editor. A colour is written as it is picked; the names when the editor
// saves them. On a phone the palette is a sheet from the bottom and the
// names editor takes the whole screen.
export const CompassSettings = ({
  module,
  lang,
  axes,
  onValueChange,
  onValueRemove,
  onAxesChange,
}: CompassSettingsProps) => {
  const { t } = useLingui();
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const [isNaming, setIsNaming] = useState(false);
  const chosen = readCompassAxisIds(module, axes);
  const colors = readCornerColors(module);
  const horizontalChoices = getCompassAxisChoices(
    axes,
    COMPASS_AXIS_KINDS.x,
    chosen.y,
  );
  const verticalChoices = getCompassAxisChoices(
    axes,
    COMPASS_AXIS_KINDS.y,
    chosen.x,
  );
  const pick = (next: CompassAxisIds) => {
    const ids = toCompassAxisIds(next);

    if (ids) onAxesChange(ids);
  };

  return (
    <div className="flex w-full flex-col gap-4">
      <AxisSelect
        label={t`Oś X (kompas X)`}
        axes={horizontalChoices}
        id={chosen.x}
        hint={
          horizontalChoices.length === 0 &&
          t`Quiz nie ma jeszcze osi poziomej w kompasie.`
        }
        onChange={(x) => pick({ ...chosen, x })}
      />
      <AxisSelect
        label={t`Oś Y (kompas Y)`}
        axes={verticalChoices}
        id={chosen.y}
        hint={
          verticalChoices.length === 0 &&
          t`Quiz nie ma jeszcze osi pionowej w kompasie.`
        }
        onChange={(y) => pick({ ...chosen, y })}
      />
      <CompassColorsField
        colors={colors}
        isPhone={isPhone}
        onChange={(corner, color) =>
          onValueChange(`${COLOR_KEY_PREFIX}${corner}`, color)
        }
      />
      <PencilButton onClick={() => setIsNaming(true)}>
        {t`Nazwy na mapie`}
      </PencilButton>
      {isNaming && (
        <CompassNamesDialog
          module={module}
          lang={lang}
          colors={colors}
          axisNames={{
            horizontal: axes.find(({ id }) => id === chosen.x)?.name,
            vertical: axes.find(({ id }) => id === chosen.y)?.name,
          }}
          isPhone={isPhone}
          onSave={(changes) => {
            for (const { key, value } of changes) {
              if (value) onValueChange(key, value);
              else onValueRemove(key);
            }
            setIsNaming(false);
          }}
          onClose={() => setIsNaming(false)}
        />
      )}
    </div>
  );
};
