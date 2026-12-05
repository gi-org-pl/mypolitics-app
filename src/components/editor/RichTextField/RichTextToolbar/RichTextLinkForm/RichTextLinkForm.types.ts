export interface RichTextLinkFormProps {
  href: string; // the address of the link at the selection, or empty
  onSave: (href: string) => void;
  onRemove: () => void;
  onCancel: () => void;
}
