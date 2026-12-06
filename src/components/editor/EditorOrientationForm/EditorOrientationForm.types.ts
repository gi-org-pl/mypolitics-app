export interface EditorOrientationFormProps {
  orientationId?: string; // the orientation to edit; none for a new one
  isPhone?: boolean;
  onClose: () => void;
}
