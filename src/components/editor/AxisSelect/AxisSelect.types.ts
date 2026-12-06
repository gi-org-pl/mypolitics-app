import type { ReactNode } from "react";

// An axis as a select offers it.
export interface AxisSelectOption {
  id: string;
  name: string; // in the language the editor edits
}

export interface AxisSelectProps {
  label: string; // the field's label, which also names the select
  axes: readonly AxisSelectOption[]; // the axes to choose from, in their order
  id?: string; // the chosen one
  hint?: ReactNode; // a line under the select
  onChange: (id: string) => void;
}
