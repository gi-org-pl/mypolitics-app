import type { PickedDraftFile } from "../BasicsReplace.types";

export interface ReplaceContentModalProps {
  isOpen: boolean;
  picked?: PickedDraftFile; // none before the first
  onConfirm: () => void;
  onCancel: () => void;
}
