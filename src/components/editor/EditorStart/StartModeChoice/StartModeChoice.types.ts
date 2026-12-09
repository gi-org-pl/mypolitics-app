import type { StartMode } from "../EditorStart.types";

export interface StartModeChoiceProps {
  mode?: StartMode; // none chosen yet
  onChange: (mode: StartMode) => void;
}
