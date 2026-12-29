import { Button, Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { TALL_OUTLINED_BUTTON_CLASS_NAME } from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TEXT_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import type { SlideConfirmModalProps } from "./SlideConfirmModal.types";
import { SlideToConfirm } from "./SlideToConfirm/SlideToConfirm";

// The one way the app asks before a step that cannot be taken back - the
// editor deleting an axis, an orientation, a question, a category, a module
// or a language; the moderation panel suspending an account, rejecting a
// quiz or removing it from publication: the place's own question and its own
// words about what goes with it or what stays, any field the step needs (a
// reason), then the slide track. There is no confirm button: one stray
// click does nothing. Cancelling is the outlined button, the close button or
// Escape, which does not reach a drawer the question is asked in. On a phone
// the cancel button takes the card's width.
export const SlideConfirmModal = ({
  isOpen,
  title,
  description,
  children,
  slideLabel,
  icon,
  isDisabled,
  onConfirm,
  onCancel,
}: SlideConfirmModalProps) => {
  const { t } = useLingui();
  const descriptionId = useId();

  return (
    <DialogPortal>
      <Modal
        closeLabel={t`Zamknij okno`}
        isOpen={isOpen}
        onClose={onCancel}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;

          event.stopPropagation();
          onCancel();
        }}
        aria-describedby={description ? descriptionId : undefined}
        className={INFO_DIALOG_CLASS_NAME}
        title={<span className={INFO_DIALOG_TITLE_CLASS_NAME}>{title}</span>}
        actions={
          <div className="flex w-full justify-end">
            <Button
              type="outlined"
              variant="primary"
              onClick={onCancel}
              className={`w-full sm:w-auto ${TALL_OUTLINED_BUTTON_CLASS_NAME}`}
            >
              {t`Anuluj`}
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-4">
          {description && (
            <div id={descriptionId} className={INFO_DIALOG_TEXT_CLASS_NAME}>
              {description}
            </div>
          )}
          {children}
          <SlideToConfirm
            key={String(isOpen)}
            label={slideLabel}
            icon={icon}
            isDisabled={isDisabled}
            onConfirm={onConfirm}
          />
        </div>
      </Modal>
    </DialogPortal>
  );
};
