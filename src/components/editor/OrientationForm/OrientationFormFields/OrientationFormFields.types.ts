import type { Ref } from "react";

import type { OrientationFormValues } from "@/types/editor";

export interface OrientationFormFieldsProps {
  idPrefix: string; // the ids of the fields start with it
  nameRef?: Ref<HTMLInputElement>; // the name field, which takes the focus when the form opens
  values: OrientationFormValues;
  isNameMissing?: boolean;
  isNameTaken?: boolean;
  isReplacingForms?: boolean;
  isWebsiteInvalid?: boolean;
  usedSymbols?: readonly string[]; // the avatar symbols of the other orientations
  usedIcons?: readonly string[]; // the icons of the other orientations
  usedParties?: readonly string[]; // the ids of the party logos of the other orientations
  isPartyMissing?: boolean; // sent with the party look and no party
  isPhone?: boolean;
  onChange: <Key extends keyof OrientationFormValues>(
    key: Key,
    value: OrientationFormValues[Key],
  ) => void;
}
