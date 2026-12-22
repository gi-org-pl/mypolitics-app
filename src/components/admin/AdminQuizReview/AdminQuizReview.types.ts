import type {
  AdminFailure,
  AdminQuizDialog,
  AdminQuizNotice,
  AdminQuizOwnerState,
  AdminQuizState,
  AdminSurvey,
} from "@/types/admin";

import type { AdminQuizSlugsProps } from "./AdminQuizSlugs/AdminQuizSlugs.types";
import type { AdminQuizTypeProps } from "./AdminQuizType/AdminQuizType.types";

export interface AdminQuizReviewProps {
  state: AdminQuizState;
  notice?: AdminQuizNotice; // what the last step did
  canAssignOwner?: boolean; // an admin may assign the author; off by default
  tags: string[]; // the tags of the quiz, as shown while they are saved
  tagsFailure?: AdminFailure; // why the last save of the tags failed
  heroElsewhere?: AdminSurvey[]; // the other published quizzes tagged hero
  slugs: Omit<AdminQuizSlugsProps, "title">; // the addresses and their saving
  type?: AdminQuizTypeProps; // the type and its saving; for an admin only
  onRetry: () => void;
  onOpen: (dialog: AdminQuizDialog) => void;
  onOpenInEditor?: () => void; // an admin opens the quiz in the editor
  isOpeningInEditor?: boolean;
  owner?: AdminQuizOwnerState; // who the author is; for an admin only
  onToggleTag: (tag: string) => void;
}
