// What the button stands on.
export type VersionsButtonSurface = "white" | "ash";

export interface VersionsButtonProps {
  count: number;
  isOpen: boolean;
  controls: string; // the id of the versions it opens
  surface?: VersionsButtonSurface;
  className?: string; // its place
  onClick: () => void;
}
