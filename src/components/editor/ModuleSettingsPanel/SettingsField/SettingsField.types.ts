import type { ReactNode } from "react";

export interface SettingsFieldProps {
  label: ReactNode;
  htmlFor?: string; // the control the label names, when it is one element
  labelId?: string; // for a control named by `aria-labelledby`
  hint?: ReactNode; // a line under the control
  error?: string; // what is wrong with the value typed: shown instead of the hint
  children: ReactNode;
}
