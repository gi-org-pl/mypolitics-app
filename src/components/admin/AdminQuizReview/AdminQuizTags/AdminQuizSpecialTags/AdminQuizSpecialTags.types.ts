import type { AdminSurvey } from "@/types/admin";

import type { AdminSpecialTag } from "../AdminQuizTags.types";

export interface AdminQuizSpecialTagsProps {
  heading: string; // the name of the group
  specialTags: AdminSpecialTag[];
  heroElsewhere?: AdminSurvey[]; // the other published quizzes tagged hero
  onToggle: (tag: string) => void;
}
