import type { ReactNode } from "react";

export interface OrientationFormFieldProps {
  label: string;
  htmlFor?: string; // the control the label names; none for a control that names itself
  labelId?: string; // for a control named with aria-labelledby
  isOptional?: boolean; // "opcjonalnie" beside the label
  children: ReactNode;
}
