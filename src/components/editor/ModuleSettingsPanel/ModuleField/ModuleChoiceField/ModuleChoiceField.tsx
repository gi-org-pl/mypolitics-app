import { ButtonSelect } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { RESULT_MODULE_VALUE_DEFINITIONS } from "@/constants/results";
import { readChoiceValue } from "@/utils/result-modules/values/readChoiceValue";

import { MODULE_CHOICE_FIELDS } from "../../ModuleSettingsPanel.constants";
import { SettingsField } from "../../SettingsField/SettingsField";
import { findModuleValue } from "../../utils/findModuleValue";
import type { ModuleChoiceFieldProps } from "./ModuleChoiceField.types";

// A key with a few choices - "Słaby wynik", "Wybór", "Grupuj" - as Athena's
// button select over the width of the panel. A module that leaves the key
// out shows the key's default chosen.
export const ModuleChoiceField = ({
  choiceKey,
  module,
  onChange,
}: ModuleChoiceFieldProps) => {
  const { i18n } = useLingui();
  const labelId = useId();
  const definition = RESULT_MODULE_VALUE_DEFINITIONS[choiceKey];
  const { label, choices } = MODULE_CHOICE_FIELDS[choiceKey];
  const saved = findModuleValue(module, choiceKey);
  const value = readChoiceValue(
    definition,
    typeof saved === "object" ? undefined : saved,
  );

  return (
    <SettingsField label={i18n._(label)} labelId={labelId}>
      <ButtonSelect
        aria-labelledby={labelId}
        isFullWidth
        selectedOptionId={value}
        onSelectedOptionIdChange={onChange}
        options={definition.choices.map((choice) => ({
          id: choice,
          text: i18n._(choices[choice as keyof typeof choices]),
        }))}
      />
    </SettingsField>
  );
};
