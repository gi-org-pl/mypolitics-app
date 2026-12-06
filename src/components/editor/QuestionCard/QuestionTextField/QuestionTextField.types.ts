export interface QuestionTextFieldProps {
  text: string; // "" while the question has none
  isReadOnly: boolean;
  onChange: (text: string) => void;
  onFocus: () => void; // a closed card opens when its text is typed into
}
