import { useId } from "react";

import { MyQuizMenu } from "@/components/editor/MyQuizMenu/MyQuizMenu";
import { MyQuizStatus } from "@/components/editor/MyQuizStatus/MyQuizStatus";
import { MyQuizTitle } from "@/components/editor/MyQuizTitle/MyQuizTitle";
import { TINT_CLASS_NAME } from "@/constants/motion";
import {
  MY_QUIZ_ACTION_FOCUS_CLASS_NAME,
  MY_QUIZ_FADED_CLASS_NAME,
} from "@/constants/my-quizzes";
import type { MyQuizRowProps } from "./MyQuizRow.types";
import { MyQuizThumbnail } from "./MyQuizThumbnail/MyQuizThumbnail";

// A quiz of the author's list on a phone, as the list rows of the home page:
// the quiz's picture with one of its orientations, the title (wrapping,
// never cut), the status line and the "more" button. The title is the row's
// one link or button.
export const MyQuizRow = ({
  quiz,
  preview,
  action,
  busy,
  handlers,
}: MyQuizRowProps) => {
  const titleId = useId();

  return (
    <article
      aria-labelledby={titleId}
      className={`relative flex w-full items-center gap-3 rounded-[20px] bg-gi-ash py-2 pr-3 pl-2 ${action ? "hover:bg-gi-ash-hover" : ""} ${TINT_CLASS_NAME} ${MY_QUIZ_ACTION_FOCUS_CLASS_NAME} ${quiz.status === "replaced" ? MY_QUIZ_FADED_CLASS_NAME : ""}`}
    >
      <MyQuizThumbnail quizId={quiz.id} title={quiz.title} preview={preview} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <MyQuizTitle
          id={titleId}
          title={quiz.title}
          action={action}
          isCopying={busy === "copy"}
          onCopy={handlers.onCopy}
          layout="row"
        />
        <MyQuizStatus
          status={quiz.status}
          isOnDevice={quiz.source === "device"}
          layout="row"
        />
      </div>
      <MyQuizMenu
        quiz={quiz}
        layout="row"
        isBusy={busy !== undefined}
        handlers={handlers}
      />
    </article>
  );
};
