import type {
  AdminQuizDialog,
  AdminQuizOwnerState,
  SurveyReviewStatus,
} from "@/types/admin";

export interface AdminQuizReviewHeaderProps {
  title?: string; // a quiz without a title gets a placeholder
  status: SurveyReviewStatus;
  isPublic?: boolean; // undefined when the API does not say
  canAssignOwner?: boolean; // an admin may assign the author; off by default
  // Leads to the addresses of the quiz; given only when the quiz has none and
  // so cannot be published yet.
  onShowAddresses?: () => void;
  onOpen: (dialog: AdminQuizDialog) => void;
  // Opens the quiz in the editor; without it there is no such button.
  onOpenInEditor?: () => void;
  isOpeningInEditor?: boolean;
  owner?: AdminQuizOwnerState; // who the author is; shown to an admin only
}
