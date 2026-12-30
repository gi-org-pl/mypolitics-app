import type {
  AdminFailure,
  AdminQuizDialog,
  AdminQuizNotice,
  AdminQuizOwnerState,
  AdminQuizState,
  AdminSurvey,
} from "@/types/admin";
import type { AdminQuizVersion } from "@/types/admin-versions";

import type { AdminQuizSlugsProps } from "./AdminQuizSlugs/AdminQuizSlugs.types";
import type { AdminQuizStatisticsProps } from "./AdminQuizStatistics/AdminQuizStatistics.types";
import type { AdminQuizTypeProps } from "./AdminQuizType/AdminQuizType.types";

export interface AdminQuizReviewProps {
  state: AdminQuizState;
  notice?: AdminQuizNotice; // what the last step did
  tags: string[]; // the tags of the quiz, as shown while they are saved
  tagsFailure?: AdminFailure; // why the last save of the tags failed
  heroElsewhere?: AdminSurvey[]; // the other published quizzes tagged hero
  slugs: Omit<AdminQuizSlugsProps, "title">; // the addresses and their saving
  type?: AdminQuizTypeProps; // the type and its saving; for an admin only
  versions: AdminQuizVersion[]; // of its project, newest first
  owner?: AdminQuizOwnerState; // the account of the quiz
  canChangeOwner?: boolean; // an admin: opens the account and changes it
  statistics: AdminQuizStatisticsProps; // of all its versions together
  onRetry: () => void;
  onOpen: (dialog: AdminQuizDialog) => void;
  onToggleTag: (tag: string) => void;
}
