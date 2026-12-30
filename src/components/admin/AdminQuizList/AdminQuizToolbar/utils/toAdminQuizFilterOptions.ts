import type { I18n } from "@lingui/core";

import type { QuizIconOption } from "@/constants/quiz-filters";
import type { QuizToolbarOption } from "@/types/quiz-filters";

// The options of a filter as its controls draw them. A list that was counted
// has none of an option it does not name.
export const toAdminQuizFilterOptions = <Value extends string>(
  options: readonly QuizIconOption<Value>[],
  chosen: readonly Value[],
  counts: Partial<Record<Value, number>> | undefined,
  i18n: I18n,
): QuizToolbarOption<Value>[] =>
  options.map(({ value, label, icon }) => ({
    value,
    label: i18n._(label),
    icon,
    count: counts && (counts[value] ?? 0),
    isChosen: chosen.includes(value),
  }));
