import { ActionList, Select } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import {
  EDITOR_SELECT_CLASS_NAME,
  EDITOR_SELECT_LIST_CLASS_NAME,
  EDITOR_SELECT_WRAPPER_CLASS_NAME,
} from "@/constants/editor";
import { isBlank } from "@/utils/text/isBlank";

import { SettingsField } from "../../SettingsField/SettingsField";
import type { ModuleAxisSelectProps } from "./ModuleAxisSelect.types";

// The axis of a double axis: Athena's select of every axis of the quiz, by its
// name.
export const ModuleAxisSelect = ({
  axes,
  id,
  onChange,
}: ModuleAxisSelectProps) => {
  const { t } = useLingui();
  const labelId = useId();
  const toName = (name: string) => (isBlank(name) ? t`Oś bez nazwy` : name);
  const current = axes.find((axis) => axis.id === id);

  return (
    <SettingsField label={t`Oś`} labelId={labelId}>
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
