import type { ResultModuleDraft } from "@/types/quiz-draft";

export interface ResultsModuleSettingsProps {
  module: ResultModuleDraft; // the module whose gear was pressed
  onEditAxes: () => void; // opens the axis drawer
  onClose: () => void; // the cross, Escape, and a deleted module
}
