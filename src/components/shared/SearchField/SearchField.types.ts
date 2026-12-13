export interface SearchFieldProps {
  label: string; // what is searched for: the name of the field, and what stands in it while it is empty
  value: string;
  id?: string; // for a form that moves the focus to the field
  errorText?: string; // what is wrong, under the field, which is then marked
  onChange: (value: string) => void;
}
