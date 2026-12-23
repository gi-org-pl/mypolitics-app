import { Input, TextArea } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { SettingsField } from "@/components/editor/SettingsField/SettingsField";
import {
  EDITOR_INPUT_CLASS_NAME,
  EDITOR_LONG_TEXT_AREA_CLASS_NAME,
  EDITOR_TEXT_AREA_WRAPPER_CLASS_NAME,
} from "@/constants/editor";
import { MODULE_TEXT_MAX_LENGTH } from "@/constants/quiz-draft";
import { findModuleValue } from "@/utils/quiz-draft/keys/findModuleValue";
import { readModuleText } from "@/utils/quiz-draft/keys/readModuleText";
import { withModuleText } from "@/utils/quiz-draft/keys/withModuleText";
import { MODULE_TEXT_FIELDS } from "./ModuleTextField.constants";
import type { ModuleTextFieldProps } from "./ModuleTextField.types";

// A text of a module in the language the editor edits: "Opis dla
// uczestnika" in a box that grows with it, a label in one line. The texts of
// the other languages are kept; a text emptied in every language takes the
// key out, so that the module says what it does by itself. The link's label
// says where the link goes.
export const ModuleTextField = ({
  textKey,
  module,
  lang,
  onChange,
}: ModuleTextFieldProps) => {
  const { i18n } = useLingui();
  const id = useId();
  const { label, placeholder } = MODULE_TEXT_FIELDS[textKey];
  const text = readModuleText(module, textKey, lang);
  const write = (next: string) =>
    onChange(withModuleText(findModuleValue(module, textKey), lang, next));

  return (
    <SettingsField
      label={i18n._(label)}
      htmlFor={id}
      hint={
        textKey === "label.link" && (
          <Trans>Link to „Strona internetowa” z karty orientacji.</Trans>
        )
      }
    >
      {textKey === "description" ? (
        <div className={EDITOR_TEXT_AREA_WRAPPER_CLASS_NAME}>
          <TextArea
            id={id}
            rows={2}
            maxLength={MODULE_TEXT_MAX_LENGTH}
            value={text}
            placeholder={i18n._(placeholder)}
            className={EDITOR_LONG_TEXT_AREA_CLASS_NAME}
            onChange={write}
          />
        </div>
      ) : (
        <Input
          id={id}
          maxLength={MODULE_TEXT_MAX_LENGTH}
          value={text}
          placeholder={i18n._(placeholder)}
          className={EDITOR_INPUT_CLASS_NAME}
          onChange={write}
        />
      )}
    </SettingsField>
  );
};
