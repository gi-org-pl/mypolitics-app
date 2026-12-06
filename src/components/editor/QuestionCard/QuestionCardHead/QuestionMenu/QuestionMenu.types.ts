export interface QuestionMenuProps {
  number: number; // of the question: names the menu, heads the phone's sheet
  canMove: boolean; // the quiz has categories to move the question to
  onDuplicate: () => void;
  onMove: () => void; // opens the list of categories
  onDelete: () => void; // asks for the confirmation
}

// One thing the menu offers.
export interface QuestionMenuItem {
  key: string;
  icon: string; // the address of its icon
  label: string;
  isDanger?: boolean; // drawn in red: it deletes
  onSelect: () => void;
}
