import type { ResultModuleDraft } from "@/types/quiz-draft";

export interface ModuleRowsFieldProps {
  module: Pick<ResultModuleDraft, "values">;
  onChange: (rows: number) => void;
}
