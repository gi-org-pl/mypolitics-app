import { ADMIN_QUIZ_TABS } from "@/constants/admin-quizzes";
import type { AdminQuizEntry, AdminQuizFilters } from "@/types/admin-quizzes";
import { containsText } from "@/utils/text/containsText";
import { toSearchText } from "@/utils/text/toSearchText";

import { getAdminQuizGaps } from "./getAdminQuizGaps";

const hasChosen = <Value>(chosen: readonly Value[], own: readonly Value[]) =>
  chosen.length === 0 || own.some((value) => chosen.includes(value));

// Whether a quiz belongs to the tab, its title or an address contains the
// search, whatever its case and diacritics, and every group of the filters
// has an option it meets.
export const matchesAdminQuizFilters = (
  quiz: AdminQuizEntry,
  {
    tab,
    query,
    topics,
    specialTags,
    types,
    gaps,
  }: Omit<AdminQuizFilters, "sort" | "page">,
): boolean =>
  ADMIN_QUIZ_TABS.some(
    ({ value, statuses }) => value === tab && statuses.includes(quiz.status),
  ) &&
  [quiz.title, ...quiz.slugs].some((text) =>
    containsText(toSearchText(text), toSearchText(query)),
  ) &&
  hasChosen(topics, quiz.topics) &&
  hasChosen(specialTags, quiz.specialTags) &&
  hasChosen(types, quiz.type ? [quiz.type] : []) &&
  hasChosen(gaps, getAdminQuizGaps(quiz));
