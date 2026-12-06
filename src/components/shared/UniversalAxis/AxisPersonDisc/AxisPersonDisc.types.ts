import type { CSSProperties } from "react";

export interface AxisPersonDiscProps {
  color?: string; // the person's tint. Absent = the grey of a bar
  testId: string; // what tests find the disc by: the comparison's image or a group marker
  style?: CSSProperties; // where the disc goes: `--axis-position`, unless an ancestor sets it
}
