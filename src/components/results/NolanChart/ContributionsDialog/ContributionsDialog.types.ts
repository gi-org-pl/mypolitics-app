import type { ContributionsSceneProps } from "@/components/results/ContributionsScene/ContributionsScene.types";

export interface ContributionsDialogProps extends ContributionsSceneProps {
  note?: string; // what the author of the quiz says of the module
  isOpen: boolean;
  onClose: () => void;
}
