import { useLingui } from "@lingui/react/macro";

import { ConfirmDeleteModal } from "@/components/editor/ConfirmDeleteModal/ConfirmDeleteModal";

import { MyQuizDeleteDescription } from "./MyQuizDeleteDescription/MyQuizDeleteDescription";
import type { MyQuizDeleteModalProps } from "./MyQuizDeleteModal.types";

// Asks before a draft of this browser is deleted, as the editor asks before
// it deletes anything: the quiz by its title, what goes with it, and the
// slider. Open while a quiz is given.
export const MyQuizDeleteModal = ({
  quiz,
  onConfirm,
  onCancel,
}: MyQuizDeleteModalProps) => {
  const { t } = useLingui();
  const title = quiz?.title ?? t`Bez tytułu`;

  return (
    <ConfirmDeleteModal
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
