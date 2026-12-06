import { ActionList, Select } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SettingsField } from "@/components/editor/SettingsField/SettingsField";
import {
  EDITOR_SELECT_CLASS_NAME,
  EDITOR_SELECT_LIST_CLASS_NAME,
  EDITOR_SELECT_WRAPPER_CLASS_NAME,
} from "@/constants/editor";
import { isBlank } from "@/utils/text/isBlank";

import type { AxisSelectProps } from "./AxisSelect.types";

// One axis of a module's settings (the axis of a double axis, a side of a
// compass): its label over Athena's select of the axes it may be, by name,
// and a line under it when there is something to say.
export const AxisSelect = ({
  label,
  axes,
  id,
  hint,
  onChange,
}: AxisSelectProps) => {
  const { t } = useLingui();
  const labelId = useId();
  const toName = (name: string) => (isBlank(name) ? t`Oś bez nazwy` : name);
  const current = axes.find((axis) => axis.id === id);

  return (
    <SettingsField label={label} labelId={labelId} hint={hint}>
      <div className={EDITOR_SELECT_WRAPPER_CLASS_NAME}>
        <Select
          aria-labelledby={labelId}
          placeholder={t`Wybierz oś`}
          value={
            current && <span className="truncate">{toName(current.name)}</span>
          }
          className={EDITOR_SELECT_CLASS_NAME}
        >
          <ActionList
            className={EDITOR_SELECT_LIST_CLASS_NAME}
            items={axes.map((axis) => ({
              label: toName(axis.name),
              isSelected: axis.id === id,
              onClick: () => onChange(axis.id),
            }))}
          />
        </Select>
      </div>
    </SettingsField>
  );
};
