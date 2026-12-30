import { useLingui } from "@lingui/react/macro";

import { MyQuizAlert } from "@/components/editor/MyQuizAlert/MyQuizAlert";
import { MY_QUIZ_KEPT_COPY_MESSAGES } from "@/constants/my-quizzes";
import { scrollIntoView } from "@/utils/dom/scrollIntoView";

import type { MyQuizKeptCopyAlertProps } from "./MyQuizKeptCopyAlert.types";

// A draft is deleted and its copy on the account stays: which quiz, and why.
// The draft's card is gone, so it stands above the list, brought into view
// for an author who was further down.
export const MyQuizKeptCopyAlert = ({
  keptCopy: { quiz, reason },
  onDismiss,
}: MyQuizKeptCopyAlertProps) => {
  const { i18n, t } = useLingui();

  return (
    <div ref={scrollIntoView} className="scroll-mt-28">
      <MyQuizAlert
        message={i18n._(
          MY_QUIZ_KEPT_COPY_MESSAGES[reason](quiz.title ?? t`Bez tytułu`),
        )}
        isFramed
        onDismiss={onDismiss}
      />
    </div>
  );
};
