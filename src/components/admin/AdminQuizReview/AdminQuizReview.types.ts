import type {
  AdminFailure,
  AdminQuizDialog,
  AdminQuizNotice,
  AdminQuizState,
} from "@/types/admin";

export interface AdminQuizReviewProps {
  state: AdminQuizState;
  notice?: AdminQuizNotice; // what the last step did
  canAssignOwner?: boolean; // an admin may assign the author; off by default
  tags: string[]; // the tags of the quiz, as shown while they are saved
  tagsFailure?: AdminFailure; // why the last save of the tags failed
  onRetry: () => void;
  onOpen: (dialog: AdminQuizDialog) => void;
  onToggleTag: (tag: string) => void;
}
