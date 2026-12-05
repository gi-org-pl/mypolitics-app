export interface LanguageAddProps {
  codes: readonly string[]; // the languages the quiz does not have yet, in the order offered
  onAdd: (code: string) => void;
}
