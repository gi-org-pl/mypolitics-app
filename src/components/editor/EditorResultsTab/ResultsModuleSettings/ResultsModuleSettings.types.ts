import type { ResultModuleDraft } from "@/types/quiz-draft";

export interface ResultsModuleSettingsProps {
  module: ResultModuleDraft; // the module whose gear was pressed
  onEditAxes: () => void; // opens the axis drawer
  onDelete: () => void; // called just before the module is deleted
  onClose: () => void; // the cross, Escape, and a deleted module
}
