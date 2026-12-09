import { Input } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SettingsField } from "@/components/editor/SettingsField/SettingsField";
import { EDITOR_INPUT_CLASS_NAME } from "@/constants/editor";

import type { CompassNameFieldProps } from "./CompassNameField.types";

// One name of the map that has no shorter form - the middle, an end of an
// axis - under its label.
export const CompassNameField = ({
  label,
  value,
  onChange,
}: CompassNameFieldProps) => {
  const { t } = useLingui();
  const id = useId();

  return (
    <SettingsField label={label} htmlFor={id}>
      <Input
        id={id}
        value={value}
        placeholder={t`Nazwa`}
        className={EDITOR_INPUT_CLASS_NAME}
        onChange={onChange}
      />
    </SettingsField>
  );
};
