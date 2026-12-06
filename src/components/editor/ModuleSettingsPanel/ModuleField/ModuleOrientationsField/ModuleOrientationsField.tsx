import { useId } from "react";

import { OrientationPickerOverlay } from "@/components/editor/OrientationPickerOverlay/OrientationPickerOverlay";
import { OrientationSlot } from "@/components/shared/OrientationSlot/OrientationSlot";
import { useOrientationPicker } from "@/utils/menu/useOrientationPicker";

import { SettingsField } from "../../SettingsField/SettingsField";
import { findWholeKind } from "../../utils/findWholeKind";
import { ModuleKindSelect } from "./ModuleKindSelect/ModuleKindSelect";
import type { ModuleOrientationsFieldProps } from "./ModuleOrientationsField.types";

// The orientations a module shows, picked by kind or one by one: a select of
// the quiz's kinds that puts every orientation of the chosen kind in the
// module, and under it the module's orientations as round avatars with a
// round plus, each opening the picker, where any of them can be ticked or
// unticked.
export const ModuleOrientationsField = ({
  label,
  groups,
  ids,
  isPhone,
  onChange,
}: ModuleOrientationsFieldProps) => {
  const labelId = useId();
  const picker = useOrientationPicker();
  const orientations = ids.flatMap(
    (id) =>
      groups
        .flatMap((group) => group.orientations)
        .find((orientation) => orientation.id === id) ?? [],
  );

  return (
    <SettingsField label={label} labelId={labelId}>
      <div
        ref={(element) => {
          picker.areaRef.current = element;
        }}
        className="relative flex flex-col gap-3"
      >
        <ModuleKindSelect
          labelledBy={labelId}
          groups={groups}
          kind={findWholeKind(groups, ids)}
          hasPick={ids.length > 0}
          onChange={(kind) =>
            onChange(
              groups
                .find((group) => group.id === kind)
                ?.orientations.map(({ id }) => id) ?? [],
            )
          }
        />
        <OrientationSlot
          orientations={orientations}
          isCompact
          targetName={label}
          onAdd={picker.open}
          onRemove={(removed) => onChange(ids.filter((id) => id !== removed))}
        />
        {picker.isOpen && (
          <OrientationPickerOverlay
            pickerRef={picker.pickerRef}
            align="start"
            targetName={label}
            groups={groups}
            excludedIds={[]}
            selectedIds={ids}
            isSingle={false}
            isPhone={isPhone}
            onDone={(picked) => {
              onChange(picked);
              picker.close();
            }}
            onClose={picker.close}
          />
        )}
      </div>
    </SettingsField>
  );
};
