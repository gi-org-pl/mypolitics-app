import type { Ref } from "react";

export interface OrientationNameFieldProps {
  id: string;
  inputRef?: Ref<HTMLInputElement>; // the form puts the focus here when it opens
  value: string;
  isMissing?: boolean; // sent empty: the field is marked and says what it needs
  isTaken?: boolean; // another orientation has this name
  isReplacingForms?: boolean; // renamed, while it has a masculine and a feminine form
  onChange: (value: string) => void;
}
