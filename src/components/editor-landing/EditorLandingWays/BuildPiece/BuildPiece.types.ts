import type { ReactNode } from "react";

export interface BuildPieceProps {
  label: string; // what the outline adds
  isBuilt: boolean;
  isNext: boolean; // the outline is the button that adds the piece
  isNamed: boolean; // the outline says what comes there
  onAdd: () => void;
  className?: string;
  outlineClassName?: string;
  children: ReactNode;
}
