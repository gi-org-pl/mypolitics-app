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

import type { AdminQuizTitleProps } from "./AdminQuizTitle.types";

// What the quiz is: its picture, its whole title, the mark of an official
// one and its address. A quiz that is closed needs none, so the lack of one
// is not marked there.
export const AdminQuizTitle = ({ quiz }: AdminQuizTitleProps) => {
  const { id, title, type, slugs, card } = quiz;
  const hasAddress =
    slugs.length > 0 || getAdminQuizGaps(quiz).includes("address");

  return (
    <div className="flex min-w-0 flex-1 items-center gap-3 xl:col-start-[quiz] xl:row-start-1">
      <QuizThumbnail
        slug={card?.slug ?? slugs[0] ?? id}
        name={title}
        colors={card?.colors ?? MY_QUIZ_NO_COLORS}
        orientations={card?.orientations ?? []}
        size="small"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex min-w-0 items-center gap-1.5">
          <Link
            to={PATHS.adminQuiz(id)}
            data-my-quiz-action
            className={`${MY_QUIZ_ACTION_CLASS_NAME} min-w-0 font-(family-name:--font-family-poppins) text-[15px] leading-5 font-bold wrap-break-word text-gi-primary`}
          >
            {title}
          </Link>
          {type === "OFFICIAL" && <OfficialMark />}
        </span>
        {hasAddress && <AdminQuizAddress slugs={slugs} size="small" />}
      </div>
    </div>
  );
};
