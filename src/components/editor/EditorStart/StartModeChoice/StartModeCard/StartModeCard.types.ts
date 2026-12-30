import type { StartMode } from "../../EditorStart.types";

export interface StartModeCardProps {
  mode: StartMode;
  groupName: string; // the radio group of the cards
  isChecked: boolean;
  onSelect: () => void;
  isRow?: boolean; // the picture stays beside the text at every size
}
