import { Link } from "react-router";

import { AdminQuizAddress } from "@/components/admin/AdminQuizAddress/AdminQuizAddress";
import { OfficialMark } from "@/components/admin/OfficialMark/OfficialMark";
import { QuizThumbnail } from "@/components/shared/QuizThumbnail/QuizThumbnail";
import {
  MY_QUIZ_ACTION_CLASS_NAME,
  MY_QUIZ_NO_COLORS,
} from "@/constants/my-quizzes";
import { PATHS } from "@/constants/paths";
import { getAdminQuizGaps } from "@/utils/admin/quiz-list/getAdminQuizGaps";
import { splitLastWord } from "@/utils/text/splitLastWord";

import type { AdminQuizTitleProps } from "./AdminQuizTitle.types";

// What the quiz is: its picture, its whole title, the mark of an official
// one and its address, or the one it takes over. A quiz that is closed needs
// none, so the lack of one is not marked there. The mark shares a box with the
// last word of the title, so it never stands on a line of its own.
export const AdminQuizTitle = ({
  quiz,
  className = "",
}: AdminQuizTitleProps) => {
  const { id, title, type, card } = quiz;
  const slugs = [...quiz.slugs, ...(quiz.takenOverSlugs ?? [])];
  const [start, lastWord] = splitLastWord(title);
  const hasAddress =
    slugs.length > 0 || getAdminQuizGaps(quiz).includes("address");

  return (
    <div className={`flex min-w-0 flex-1 items-center gap-3 ${className}`}>
      <QuizThumbnail
        slug={card?.slug ?? slugs[0] ?? id}
        name={title}
        colors={card?.colors ?? MY_QUIZ_NO_COLORS}
        orientations={card?.orientations ?? []}
        size="small"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <Link
          to={PATHS.adminQuiz(id)}
          data-my-quiz-action
          className={`${MY_QUIZ_ACTION_CLASS_NAME} min-w-0 font-(family-name:--font-family-poppins) text-[15px] leading-5 font-bold wrap-break-word text-gi-primary`}
        >
          {start}
          <span className="inline-flex max-w-full items-center gap-1 align-bottom">
            <span className="min-w-0">{lastWord}</span>
            {type === "OFFICIAL" && (
              <span className="relative z-10 flex">
                <OfficialMark />
              </span>
            )}
          </span>
        </Link>
        {hasAddress && <AdminQuizAddress slugs={slugs} size="small" />}
      </div>
    </div>
  );
};
