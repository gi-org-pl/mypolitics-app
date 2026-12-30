import type {
  AdminQuizDialog,
  AdminQuizOwnerState,
  SurveyReviewStatus,
  SurveyType,
} from "@/types/admin";
import type { Survey } from "@/types/survey";

export interface AdminQuizReviewHeaderProps {
  survey: Survey;
  slugs: string[]; // the main one first
  status: SurveyReviewStatus;
  isPublic: boolean;
  type?: SurveyType;
  owner?: AdminQuizOwnerState; // the account the quiz belongs to
  canChangeOwner?: boolean; // an admin: opens the account and changes it
  onShowAddresses?: () => void; // the quiz lacks an address, set there
  onOpen: (dialog: AdminQuizDialog) => void;
}
