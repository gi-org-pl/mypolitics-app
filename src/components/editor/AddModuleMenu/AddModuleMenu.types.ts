import type { ResultModuleType } from "@/types/results";

export interface AddModuleMenuProps {
  hasHeader: boolean; // the quiz has a header already: it has at most one
  isSheetOpen?: boolean; // a phone shows the menu only as a sheet opened from "Dodaj moduł"
  onAdd: (type: ResultModuleType) => void; // the tab adds the module with its defaults and opens it
  onClose: () => void; // the cross and Escape of the phone sheet, and a press on the dimmed editor
}
