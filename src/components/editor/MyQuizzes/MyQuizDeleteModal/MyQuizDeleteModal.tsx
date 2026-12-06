import { useLingui } from "@lingui/react/macro";

import { SlideConfirmModal } from "@/components/shared/SlideConfirmModal/SlideConfirmModal";

import { MyQuizDeleteDescription } from "./MyQuizDeleteDescription/MyQuizDeleteDescription";
import type { MyQuizDeleteModalProps } from "./MyQuizDeleteModal.types";

// Asks before a draft of this browser is deleted, as the editor asks before
// it deletes anything (the shared slide-to-confirm): the quiz by its title,
// what goes with it, and the slider. Open while a quiz is given.
export const MyQuizDeleteModal = ({
  quiz,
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
        quiz && (
          <MyQuizDeleteDescription
            questionCount={quiz.questionCount ?? 0}
            orientationCount={quiz.orientationCount ?? 0}
          />
        )
      }
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
};
