import { useState } from "react";

import type { OrientationFormValues } from "@/types/editor";

import { validateOrientationForm } from "./validateOrientationForm";

// The values of the orientation form while it is open, from the ones it
// opened with. Sending checks them: with a problem, the fields show it from
// then on and the focus goes to the first one; without, the values go out
// with the name and the website trimmed.
export const useOrientationForm = (
  initialValues: OrientationFormValues,
  fieldIds: { name: string; website: string },
  onSubmit: (values: OrientationFormValues) => void,
) => {
  const [values, setValues] = useState(initialValues);
  const [isChecked, setIsChecked] = useState(false);
  const problems = validateOrientationForm(values);

  return {
    values,
    isNameMissing: isChecked && problems.isNameMissing,
    isWebsiteInvalid: isChecked && problems.isWebsiteInvalid,
    isRenamed: values.name.trim() !== initialValues.name.trim(),
    set: <Key extends keyof OrientationFormValues>(
      key: Key,
      value: OrientationFormValues[Key],
    ) => setValues((current) => ({ ...current, [key]: value })),
    submit: () => {
      if (problems.isNameMissing || problems.isWebsiteInvalid) {
        setIsChecked(true);
        document
          .getElementById(
            problems.isNameMissing ? fieldIds.name : fieldIds.website,
          )
          ?.focus();
        return;
      }

      onSubmit({
        ...values,
        name: values.name.trim(),
        website: values.website.trim(),
      });
    },
  };
};
