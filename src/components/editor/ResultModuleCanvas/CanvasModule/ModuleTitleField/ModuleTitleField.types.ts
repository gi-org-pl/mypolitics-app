export interface ModuleTitleFieldProps {
  title: string; // the module's title in the language the editor edits; empty: none yet
  placeholder: string; // the module's type: "Ranking"
  onChange: (title: string) => void; // on Enter or leaving the field, when it changed
}
