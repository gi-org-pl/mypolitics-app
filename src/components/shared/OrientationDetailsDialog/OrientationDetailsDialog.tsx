import { Button, Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TEXT_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";

import type { OrientationDetailsDialogProps } from "./OrientationDetailsDialog.types";

// The details of an orientation, in the dialog a module explains itself in:
// its mark and its name as the title, its slogan, and its description. They
// are written by a quiz author, so they are drawn as text and never as
// markup; the line breaks of the description are kept. Closing the dialog
// hands the focus back to the mark that opened it.
export const OrientationDetailsDialog = ({
  orientation,
  details,
  isOpen,
  onClose,
}: OrientationDetailsDialogProps) => {
  const { t } = useLingui();
  const descriptionId = useId();

  return (
    <DialogPortal>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        aria-describedby={descriptionId}
        className={INFO_DIALOG_CLASS_NAME}
        title={
          <span
            className={`flex items-center gap-3 ${INFO_DIALOG_TITLE_CLASS_NAME}`}
          >
            <OrientationAvatar
              imageUrl={orientation.imageUrl}
              color={orientation.color}
              size="regular"
            />
            <span className="min-w-0 wrap-break-word">{details.name}</span>
          </span>
        }
        actions={
          <Button
            type="primary"
            variant="primary"
            onClick={onClose}
            className={TALL_BUTTON_CLASS_NAME}
          >
            {t`Zamknij`}
          </Button>
        }
      >
        <div id={descriptionId} className="flex flex-col gap-2">
          {details.slogan && (
            <p className="text-base leading-5 font-bold text-gi-primary">
              {details.slogan}
            </p>
          )}
          {details.text && (
            <p className={`${INFO_DIALOG_TEXT_CLASS_NAME} whitespace-pre-line`}>
              {details.text}
            </p>
          )}
        </div>
      </Modal>
    </DialogPortal>
  );
};
