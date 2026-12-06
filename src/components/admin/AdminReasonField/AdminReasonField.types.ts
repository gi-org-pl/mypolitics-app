export interface AdminReasonFieldProps {
  label: string; // "Uzasadnienie", "Uwagi dla autora", "Powód"
  value: string;
  onChange: (value: string) => void;
  isDisabled?: boolean; // while the step is sent
}
