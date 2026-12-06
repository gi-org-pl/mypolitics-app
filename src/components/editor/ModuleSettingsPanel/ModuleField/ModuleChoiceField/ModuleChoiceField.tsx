import { useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { SettingsField } from "@/components/editor/SettingsField/SettingsField";
import { SegmentedChoice } from "@/components/shared/SegmentedChoice/SegmentedChoice";
import { RESULT_MODULE_VALUE_DEFINITIONS } from "@/constants/results";
import { findModuleValue } from "@/utils/quiz-draft/keys/findModuleValue";
import { readChoiceValue } from "@/utils/result-modules/values/readChoiceValue";
import { MODULE_CHOICE_FIELDS } from "../../ModuleSettingsPanel.constants";
import type { ModuleChoiceFieldProps } from "./ModuleChoiceField.types";

// A key with a few choices - a weak result, the selection, the grouping - as
// segments of a grey track over the width of the panel, the chosen one lifted
// in white. A module that leaves the key out shows the key's default chosen.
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
      <SegmentedChoice
        labelledBy={labelId}
        look="raised"
        value={value}
        onChange={onChange}
        options={definition.choices.map((choice) => ({
          id: choice,
          label: i18n._(choices[choice as keyof typeof choices]),
        }))}
      />
    </SettingsField>
  );
};
