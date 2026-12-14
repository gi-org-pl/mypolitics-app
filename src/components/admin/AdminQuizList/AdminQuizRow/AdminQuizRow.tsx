import { Link } from "react-router";

import arrowIcon from "@/assets/icons/arrow-right.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { QUIZ_SPECIAL_TAG_OPTIONS } from "@/constants/quiz-tags";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { QuizStatusPill } from "../../QuizStatusPill/QuizStatusPill";
import { SpecialTagBadge } from "../../SpecialTagBadge/SpecialTagBadge";
import type { AdminQuizRowProps } from "./AdminQuizRow.types";

// One quiz of the list: its title, which wraps, its status, its special
// tags in the order of the dictionary, and the arrow to its review. The
// whole row is the link. On a phone the status and the special tags go under
// the title, so the title keeps the row's width and never breaks inside a
// word.
export const AdminQuizRow = ({ survey }: AdminQuizRowProps) => (
  <li>
    <Link
      to={PATHS.adminQuiz(survey.id)}
      className={`flex min-h-14 items-center gap-3 rounded-2xl border border-gi-dark-ash bg-background px-4 py-3 text-gi-primary hover:bg-gi-ash ${FOCUS_CLASS_NAME}`}
    >
      <span className="flex min-w-0 flex-1 flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-3">
        <span className="w-full min-w-0 text-base leading-5 font-bold wrap-break-word sm:w-auto sm:flex-1">
          {survey.title}
        </span>
        <span className="flex flex-wrap items-center gap-1.5">
          <QuizStatusPill status={survey.status} />
          {QUIZ_SPECIAL_TAG_OPTIONS.filter(({ value }) =>
            survey.tags?.includes(value),
          ).map(({ value }) => (
            <SpecialTagBadge key={value} tag={value} />
          ))}
        </span>
      </span>
      <span
        aria-hidden
        className={`${LINK_ICON_MASK_CLASS_NAME} size-4 shrink-0 bg-gi-primary mask-contain`}
        style={getIconMaskStyle(arrowIcon)}
      />
    </Link>
  </li>
);
