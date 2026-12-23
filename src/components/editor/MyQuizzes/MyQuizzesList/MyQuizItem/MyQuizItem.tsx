import { useLingui } from "@lingui/react/macro";

import { MyQuizAlert } from "@/components/editor/MyQuizAlert/MyQuizAlert";
import {
  MY_QUIZ_FAILURE_MESSAGES,
  MY_QUIZ_FAILURE_REASON_MESSAGES,
  MY_QUIZ_NOTE_STATUSES,
} from "@/constants/my-quizzes";

import { MyQuizCard } from "./MyQuizCard/MyQuizCard";
import { MY_QUIZ_PANEL_CLASS_NAMES } from "./MyQuizItem.constants";
import type { MyQuizItemProps } from "./MyQuizItem.types";
import { MyQuizNote } from "./MyQuizNote/MyQuizNote";
import { MyQuizRow } from "./MyQuizRow/MyQuizRow";
import { getMyQuizAction } from "./utils/getMyQuizAction";
import { useMyQuizPreview } from "./utils/useMyQuizPreview";

// One quiz of the author's list: its card on a computer or its row on a
// phone, with its picture read once it is on the page. A quiz the review
// sent back, rejected or removed sits on a light panel that carries the
// reviewer's words under it; the note's fix button opens it in the editor
// (an account's quiz is copied into this browser first). A task on the quiz that did not work says so on the same panel,
// red when there is no note, with the retry button.
export const MyQuizItem = ({
  quiz,
  layout,
  busy,
  failure,
  loadPreview,
  handlers,
  onDismissFailure,
}: MyQuizItemProps) => {
  const { t, i18n } = useLingui();
  const preview = useMyQuizPreview(quiz, loadPreview);
  const action = getMyQuizAction(quiz);
  const note = MY_QUIZ_NOTE_STATUSES.includes(quiz.status)
    ? quiz.reviewNote
    : undefined;
  const entry = { quiz, preview, action, busy, handlers };
  const panel = note ? "note" : failure ? "failure" : "none";
  const reasonMessage =
    failure?.reason &&
    MY_QUIZ_FAILURE_REASON_MESSAGES[failure.kind]?.[failure.reason];

  return (
    <div
      className={`flex w-full flex-col ${MY_QUIZ_PANEL_CLASS_NAMES[panel]} ${panel !== "none" && layout === "card" ? "rounded-3xl" : "rounded-[20px]"}`}
    >
      {layout === "card" ? <MyQuizCard {...entry} /> : <MyQuizRow {...entry} />}
      {note && (
        <MyQuizNote
          note={note}
          title={quiz.title ?? t`Bez tytułu`}
          layout={layout}
          isCopying={busy === "copy"}
          onFix={() => handlers.onCopy(quiz.id)}
        />
      )}
      {failure && (
        <div
          className={
            layout === "card"
              ? `px-5 pb-3 ${note ? "" : "pt-3"}`
              : `px-4 pb-2 ${note ? "" : "pt-2"}`
          }
        >
          <MyQuizAlert
            message={i18n._(
              reasonMessage ?? MY_QUIZ_FAILURE_MESSAGES[failure.kind],
            )}
            onRetry={failure.retry}
            onDismiss={onDismissFailure}
          />
        </div>
      )}
    </div>
  );
};
