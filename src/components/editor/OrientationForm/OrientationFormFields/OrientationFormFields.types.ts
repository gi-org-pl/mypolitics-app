import type { OrientationFormValues } from "@/types/editor";

export interface OrientationFormFieldsProps {
  idPrefix: string; // the ids of the fields start with it
  values: OrientationFormValues;
  isNameMissing?: boolean;
  isNameTaken?: boolean;
  isReplacingForms?: boolean;
  isWebsiteInvalid?: boolean;
  isPhone?: boolean;
  onChange: <Key extends keyof OrientationFormValues>(
    key: Key,
    value: OrientationFormValues[Key],
  ) => void;
}
