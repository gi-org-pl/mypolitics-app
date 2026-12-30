import { Trans, useLingui } from "@lingui/react/macro";

import uploadIcon from "@/assets/icons/upload.svg";
import { SlideConfirmModal } from "@/components/shared/SlideConfirmModal/SlideConfirmModal";
import type { ReplaceContentModalProps } from "./ReplaceContentModal.types";
import { ReplaceContentVersion } from "./ReplaceContentVersion/ReplaceContentVersion";
import { isFileOfOtherQuiz } from "./utils/isFileOfOtherQuiz";

// Asks before the content of a file replaces the draft's, with the shared
// slide-to-confirm: the quiz as it is and as it will be, one under the other.
// When the file comes from another quiz of the API, it says that quiz is not
// the one that changes.
export const ReplaceContentModal = ({
  isOpen,
  picked,
  onConfirm,
  onCancel,
}: ReplaceContentModalProps) => {
  const { t } = useLingui();

  return (
    <SlideConfirmModal
      isOpen={isOpen}
      title={t`Zastąpić treść quizu?`}
      description={
        picked && (
          <div className="flex flex-col gap-2 pt-2">
            <ReplaceContentVersion label={t`Teraz`} draft={picked.current} />
            <ReplaceContentVersion
              label={t`Z pliku ${picked.fileName}`}
              draft={picked.file.draft}
            />
            {isFileOfOtherQuiz(picked.current, picked.file.draft) && (
              <p className="pt-1">
                <Trans>
                  Zmieni się tylko ten szkic, nie quiz, z którego pochodzi plik.
                </Trans>
              </p>
            )}
          </div>
        )
      }
      slideLabel={t`Przesuń, aby zastąpić`}
      icon={uploadIcon}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
};
