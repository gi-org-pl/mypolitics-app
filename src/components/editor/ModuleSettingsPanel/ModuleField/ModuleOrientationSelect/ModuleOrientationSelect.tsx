import { ActionList, Select } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { SettingsField } from "@/components/editor/SettingsField/SettingsField";
import {
  EDITOR_SELECT_CLASS_NAME,
  EDITOR_SELECT_LIST_CLASS_NAME,
  EDITOR_SELECT_WRAPPER_CLASS_NAME,
} from "@/constants/editor";
import type { ModuleOrientationSelectProps } from "./ModuleOrientationSelect.types";
import { OrientationOption } from "./OrientationOption/OrientationOption";

// The orientation of a single axis: Athena's select of every orientation of the
// quiz, each with its avatar, kind after kind.
export const ModuleOrientationSelect = ({
  groups,
  id,
  onChange,
}: ModuleOrientationSelectProps) => {
  const { t } = useLingui();
  const labelId = useId();
  const orientations = groups.flatMap((group) => group.orientations);
  const current = orientations.find((orientation) => orientation.id === id);

  return (
    <SettingsField label={t`Orientacja`} labelId={labelId}>
      <div className={EDITOR_SELECT_WRAPPER_CLASS_NAME}>
        <Select
          aria-labelledby={labelId}
          placeholder={t`Wybierz orientację`}
          value={current && <OrientationOption orientation={current} />}
          className={EDITOR_SELECT_CLASS_NAME}
        >
          <ActionList
            className={EDITOR_SELECT_LIST_CLASS_NAME}
            items={orientations.map((orientation) => ({
              label: <OrientationOption orientation={orientation} />,
              isSelected: orientation.id === id,
              onClick: () => onChange(orientation.id),
            }))}
          />
        </Select>
      </div>
    </SettingsField>
  );
};
