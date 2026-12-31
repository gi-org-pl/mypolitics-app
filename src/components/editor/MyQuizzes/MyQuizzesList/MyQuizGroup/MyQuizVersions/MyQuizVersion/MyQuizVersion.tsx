import { Trans, useLingui } from "@lingui/react/macro";

import { MyQuizActionLabel } from "@/components/editor/MyQuizActionLabel/MyQuizActionLabel";
import { MyQuizAlert } from "@/components/editor/MyQuizAlert/MyQuizAlert";
import { MyQuizMenu } from "@/components/editor/MyQuizMenu/MyQuizMenu";
import { MyQuizStatus } from "@/components/editor/MyQuizStatus/MyQuizStatus";
import { LiveVersionMark } from "@/components/shared/LiveVersionMark/LiveVersionMark";
import { TINT_CLASS_NAME } from "@/constants/motion";
import {
  MY_QUIZ_ACTION_FOCUS_CLASS_NAME,
  MY_QUIZ_NOTE_STATUSES,
} from "@/constants/my-quizzes";
import { toNumericDate } from "@/utils/date/toNumericDate";
import { getMyQuizFailureMessage } from "@/utils/my-quizzes/getMyQuizFailureMessage";

import { MyQuizNote } from "../../../MyQuizNote/MyQuizNote";
import { getMyQuizAction } from "../../../utils/getMyQuizAction";
import type { MyQuizVersionProps } from "./MyQuizVersion.types";

// An earlier version of a quiz: its number, which opens it where it can be
// opened, the mark of the one people take, its title where it has its own,
// its status and when it was made. It has its own menu, and its own words of
// the reviewer and of a task that did not work.
export const MyQuizVersion = ({
  quiz,
  number,
  isLive,
  title,
  layout,
  busy,
  failure,
  handlers,
  onDismissFailure,
}: MyQuizVersionProps) => {
  const { t, i18n } = useLingui();
  const action = getMyQuizAction(quiz);
  const versionTitle = t`${title}, wersja ${number}`;
  const createdAt = quiz.version?.createdAt ?? quiz.changedAt;

  return (
    <li className="relative rounded-xl bg-white has-[[aria-haspopup][aria-expanded=true]]:z-30">
      <div
        className={`relative flex items-center gap-2 rounded-xl py-2 pr-2 pl-3 ${action ? "hover:bg-gi-ash/50" : ""} ${TINT_CLASS_NAME} ${MY_QUIZ_ACTION_FOCUS_CLASS_NAME}`}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-1 text-sm leading-4.5 text-gi-dark-gray">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="shrink-0 font-bold text-gi-primary">
              <MyQuizActionLabel
                action={action}
                isCopying={busy === "copy"}
                onCopy={handlers.onCopy}
              >
                <Trans>Wersja {number}</Trans>
              </MyQuizActionLabel>
            </span>
            {isLive && <LiveVersionMark />}
            {quiz.title && quiz.title !== title && (
              <span className="min-w-0 wrap-break-word">{quiz.title}</span>
            )}
          </div>
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-0.5">
            <MyQuizStatus
              status={quiz.status}
              isOnDevice={quiz.source === "device"}
              layout="row"
            />
            <span className="shrink-0 tabular-nums">
              {toNumericDate(createdAt.slice(0, 10), i18n.locale)}
            </span>
          </div>
        </div>
        <MyQuizMenu
          quiz={quiz}
          title={versionTitle}
          layout={layout}
          isBusy={busy !== undefined}
          handlers={handlers}
        />
      </div>
      {quiz.reviewNote && MY_QUIZ_NOTE_STATUSES.includes(quiz.status) && (
        <MyQuizNote
          note={quiz.reviewNote}
          title={versionTitle}
          layout="row"
          isCopying={busy === "copy"}
          onFix={() => handlers.onCopy(quiz.id)}
        />
      )}
      {failure && (
        <div className="px-3 pb-2">
          <MyQuizAlert
            message={i18n._(getMyQuizFailureMessage(failure))}
            onRetry={failure.retry}
            onDismiss={() => onDismissFailure(failure)}
          />
        </div>
      )}
    </li>
  );
};
