import type {
  AdminQuizDialog,
  AdminQuizNotice,
  AdminQuizState,
} from "@/types/admin";

export interface AdminQuizReviewProps {
  state: AdminQuizState;
  notice?: AdminQuizNotice; // what the last step did
  canAssignOwner?: boolean; // an admin may assign the author; off by default
  onRetry: () => void;
  onOpen: (dialog: AdminQuizDialog) => void;
}
