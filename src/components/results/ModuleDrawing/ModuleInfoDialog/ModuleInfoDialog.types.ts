import type { DrawnModuleType } from "@/types/results";

export interface ModuleInfoDialogProps {
  type: DrawnModuleType; // chooses the illustration of how the module works
  title?: string; // the title of the module. Absent = the dialog is named "Informacje"
  description?: string; // the explanation written by the quiz author
  isOpen: boolean;
  onClose: () => void;
}
