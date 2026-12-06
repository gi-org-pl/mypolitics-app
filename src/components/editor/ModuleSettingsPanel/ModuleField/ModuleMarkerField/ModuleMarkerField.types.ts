import type { ResultModuleDraft } from "@/types/quiz-draft";

export interface ModuleMarkerFieldProps {
  module: Pick<ResultModuleDraft, "values">;
  onChange: (value: number | string) => void; // a place on the bar, or the word that switches the marker off
}
