import type { ReactNode } from "react";

export interface AccountRowProps {
  // In the round tile at the start, decorative: the address of an icon,
  // drawn in the colour of the page, or a picture in its own colours.
  icon: string | ReactNode;
  label: string; // what the row is about
  labelId?: string; // the id of the label, for a control the label names
  value?: ReactNode; // the current value, in bold under the label
  action?: ReactNode; // the one control at the end: an icon button or a choice
  children?: ReactNode; // under the row: a form that edits it, a message
}
