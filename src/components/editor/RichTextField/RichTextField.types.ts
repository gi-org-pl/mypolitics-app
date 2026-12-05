export interface RichTextFieldProps {
  label: string; // the field's name, for a screen reader: "Opis"
  value: string; // Markdown
  onChange: (markdown: string) => void;
}
