import type { AdminSurvey } from "@/types/admin";

import type { AdminSpecialTag } from "../../AdminQuizTags.types";

export interface AdminQuizSpecialTagRowProps {
  specialTag: AdminSpecialTag;
  others: AdminSurvey[]; // other quizzes that hold this tag, which only one may
  onToggle: () => void;
}
