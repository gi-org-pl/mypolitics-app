import type { ReactNode } from "react";

export interface SceneDialogProps {
  title: string;
  descriptionId: string; // the element that describes the dialog to a screen reader
  note?: string; // the words of the quiz's author, drawn by the scene
  isWide?: boolean; // room for a picture beside its answers, from the tablet up. Default false
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}
