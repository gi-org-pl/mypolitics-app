export interface EditorOrientationFormProps {
  orientationId?: string; // the orientation to edit; none for a new one
  isPhone?: boolean;
  onDelete?: (id: string) => void; // called just before the orientation is deleted
  onClose: () => void;
}
