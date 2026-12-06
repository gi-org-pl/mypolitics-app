import type { StartSource } from "../../../EditorStart.types";

export interface StartSourceRowProps {
  source: StartSource;
  groupName: string; // the radio group of the list
  isChecked: boolean;
  onSelect: () => void;
}
