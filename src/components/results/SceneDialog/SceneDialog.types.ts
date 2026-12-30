import type { ReactNode } from "react";

export interface SceneDialogProps {
  title: string;
  descriptionId: string; // the element that describes the dialog to a screen reader
  note?: string; // the words of the quiz's author, drawn by the stage of the scene
  isWide?: boolean; // room for a scene beside its controls, from the tablet up. Default false
  isStill?: boolean; // nothing in it can be changed, so it never gets a footer. Default false
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}
