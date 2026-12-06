export interface OrientationFormActionsProps {
  isNew: boolean; // "Dodaj orientację" instead of "Zapisz"
  onDelete?: () => void; // "Usuń" at the start, for an orientation that exists
  onCancel: () => void;
  onSubmit: () => void;
}
