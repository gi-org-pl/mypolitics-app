export interface AdminQuizVersionsButtonProps {
  count: number;
  isOpen: boolean;
  controls: string; // the id of the versions it opens
  onClick: () => void;
}
