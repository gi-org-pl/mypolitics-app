import { Input } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { ORIENTATION_INPUT_CLASS_NAME } from "../OrientationForm.constants";
import type { OrientationNameFieldProps } from "./OrientationNameField.types";

// "Nazwa" of the orientation form. Under it, at most one line: what is
// missing when the form was sent without a name; that a new name replaces
// the masculine and feminine forms an import brought; or that another
// orientation already has this name, which is allowed.
export const OrientationNameField = ({
  id,
  inputRef,
  value,
  isMissing = false,
  isTaken = false,
  isReplacingForms = false,
  onChange,
}: OrientationNameFieldProps) => {
  const { t } = useLingui();
  const hint = isReplacingForms
    ? t`Ta orientacja ma formę męską i żeńską - nowa nazwa zastąpi obie.`
    : isTaken
      ? t`Taka nazwa już jest.`
      : undefined;

  return (
    <Input
      ref={inputRef}
      id={id}
      value={value}
      autoComplete="off"
      isError={isMissing}
      errorText={isMissing ? t`Podaj nazwę orientacji.` : undefined}
      helper={hint}
      className={ORIENTATION_INPUT_CLASS_NAME}
      onChange={onChange}
    />
  );
};
