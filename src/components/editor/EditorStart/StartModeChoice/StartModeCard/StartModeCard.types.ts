import type { StartMode } from "../../EditorStart.types";

export interface StartModeCardProps {
  mode: StartMode;
  groupName: string; // the radio group of the cards
  isChecked: boolean;
  onSelect: () => void;
}
