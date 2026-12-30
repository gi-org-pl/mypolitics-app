import type {
  AdminQuizDialog,
  AdminQuizOwnerState,
  SurveyReviewStatus,
  SurveyType,
} from "@/types/admin";
import type { AdminQuizVersion } from "@/types/admin-versions";
import type { Survey } from "@/types/survey";

export interface AdminQuizReviewHeaderProps {
  survey: Survey;
  slugs: string[]; // its own or those it takes over, the main one first
  status: SurveyReviewStatus;
  isPublic: boolean;
  type?: SurveyType;
  versions: AdminQuizVersion[]; // of its project, newest first
  owner?: AdminQuizOwnerState; // the account the quiz belongs to
  canChangeOwner?: boolean; // an admin: opens the account and changes it
  onShowAddresses?: () => void; // the quiz lacks an address, set there
  onOpen: (dialog: AdminQuizDialog) => void;
}
