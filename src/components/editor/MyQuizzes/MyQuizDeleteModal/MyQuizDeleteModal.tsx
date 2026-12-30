import { useLingui } from "@lingui/react/macro";

import { SlideConfirmModal } from "@/components/shared/SlideConfirmModal/SlideConfirmModal";

import { MyQuizDeleteDescription } from "./MyQuizDeleteDescription/MyQuizDeleteDescription";
import type { MyQuizDeleteModalProps } from "./MyQuizDeleteModal.types";

// Asks before a draft is deleted, as the editor asks before it deletes
// anything (the shared slide-to-confirm): the quiz by its title, what goes
// with it - from this device, with its copy on the account, or from the
// account for good - and the slider. Open while a quiz is given.
export const MyQuizDeleteModal = ({
  quiz,
  isSignedOut = false,
  onConfirm,
  onCancel,
}: MyQuizDeleteModalProps) => {
  const { t } = useLingui();
  const title = quiz?.title ?? t`Bez tytułu`;

  return (
    <SlideConfirmModal
      isOpen={quiz !== undefined}
      title={t`Usunąć quiz „${title}”?`}
      description={
        quiz?.source === "account"
          ? t`Quiz zostanie usunięty z Twojego konta. Tego nie da się cofnąć.`
          : quiz && (
              <MyQuizDeleteDescription
                questionCount={quiz.questionCount ?? 0}
                orientationCount={quiz.orientationCount ?? 0}
                hasAccountCopy={quiz.hasAccountCopy && !isSignedOut}
                isInReview={quiz.status === "in-review"}
              />
            )
      }
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
};
