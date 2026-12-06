import type { ReactNode } from "react";

export interface ConsentDialogFrameProps {
  // The element that names the dialog: the title of its content.
  titleId: string;
  // Without it the dialog has no close button: it waits for a choice.
  onClose?: () => void;
  children: ReactNode;
}
