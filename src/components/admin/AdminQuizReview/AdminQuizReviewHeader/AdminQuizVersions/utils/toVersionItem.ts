import type { I18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { ActionMenuItem } from "@/components/shared/ActionMenu/ActionMenu.types";
import { MY_QUIZ_STATUS_LOOK } from "@/constants/my-quizzes";
import { PATHS } from "@/constants/paths";
import type { AdminQuizVersion } from "@/types/admin-versions";
import { toQuizStatusLabel } from "@/utils/admin/quizzes/quiz-status/toQuizStatusLabel";
import { toShortDate } from "@/utils/date/toShortDate";

// A version as an item of the switch: the icon of its status, its number,
// the day it was made and its status - or that it is the live one, since
// more than one version may be published.
export const toVersionItem = (
  { id, number, status, createdAt, isLive }: AdminQuizVersion,
  currentId: string,
  i18n: I18n,
): ActionMenuItem => {
  const { icon, colorClassName, label } =
    MY_QUIZ_STATUS_LOOK[toQuizStatusLabel(status)];

  return {
    key: id,
    icon,
    iconClassName: colorClassName,
    label: i18n._(msg`Wersja ${number}`),
    detail: [
      toShortDate(createdAt, i18n.locale),
      i18n._(isLive ? msg`Aktualna` : label),
    ]
      .filter(Boolean)
      .join(" · "),
    to: PATHS.adminQuiz(id),
    isCurrent: id === currentId,
  };
};
