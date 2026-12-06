import type {
  AdminQuizDialog,
  AdminQuizNotice,
  AdminQuizState,
} from "@/types/admin";

export interface AdminQuizReviewProps {
  state: AdminQuizState;
  notice?: AdminQuizNotice; // what the last step did
  onRetry: () => void;
  onOpen: (dialog: AdminQuizDialog) => void;
}
