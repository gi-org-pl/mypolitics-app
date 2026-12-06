import type { ResultModuleDraft } from "@/types/quiz-draft";

export interface ModuleTextFieldProps {
  textKey: "label.link" | "label.empty" | "description";
  module: Pick<ResultModuleDraft, "values">;
  lang: string; // the language the text is read and written in
  onChange: (value: Record<string, string> | undefined) => void; // the text in every language; none: the key is taken out
}
