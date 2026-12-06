export interface StartTitleFieldProps {
  value: string;
  onChange: (value: string) => void;
  isCopy?: boolean; // the title of a quiz made from another: "Tytuł nowego quizu"
}
