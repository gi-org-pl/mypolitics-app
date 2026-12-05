import { Button, Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import type { CSSProperties } from "react";
import { useId } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TEXT_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { getSafeColor } from "@/utils/color/getSafeColor";

import { ORIENTATION_TYPE_LABELS } from "./OrientationDetailsDialog.constants";
import type { OrientationDetailsDialogProps } from "./OrientationDetailsDialog.types";

// The card of an orientation, in the dialog a module explains itself in: a
// band in the colour of the orientation with its mark, its kind and its
// name, then its slogan, its description and its web page. The texts are
// written by a quiz author, so they are drawn as text and never as markup;
// the line breaks of the description are kept. The dialog is named by the
// name alone; its kind is read with its description. Where the result can be
// compared with the orientation, the card offers it as its main action.
// Closing hands the focus back to the mark that opened it.
export const OrientationDetailsDialog = ({
  orientation,
  details,
  isOpen,
  onClose,
  onCompare,
}: OrientationDetailsDialogProps) => {
  const { i18n, t } = useLingui();
  const descriptionId = useId();
  const typeLabel = ORIENTATION_TYPE_LABELS[orientation.type];
  const color = getSafeColor(orientation.color);

  return (
    <DialogPortal>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        aria-describedby={descriptionId}
        className={INFO_DIALOG_CLASS_NAME}
        title={
          <span
            data-testid="orientation-details-band"
            className={`-mx-[23px] -mt-[23px] mb-1 flex items-center gap-3 rounded-t-4xl px-[23px] py-4 ${color ? "bg-(--orientation-color)/10" : "bg-gi-ash"} ${INFO_DIALOG_TITLE_CLASS_NAME}`}
            style={
              color
                ? ({ "--orientation-color": color } as CSSProperties)
                : undefined
            }
          >
            <OrientationAvatar
              imageUrl={orientation.imageUrl}
              color={orientation.color}
              size="regular"
            />
            <span className="flex min-w-0 flex-col">
              {typeLabel && (
                <span
                  aria-hidden="true"
                  className="text-xs leading-4 font-bold text-gi-dark-gray uppercase"
                >
                  {i18n._(typeLabel)}
                </span>
              )}
              <span className="min-w-0 wrap-break-word">{details.name}</span>
            </span>
          </span>
        }
        actions={
          <div className="flex w-full flex-col gap-2">
            {onCompare && (
              <Button
                type="primary"
                variant="primary"
                onClick={onCompare}
                className={TALL_BUTTON_CLASS_NAME}
              >
                {t`Porównaj`}
              </Button>
            )}
            <Button
              type={onCompare ? "ghost" : "primary"}
              variant="primary"
              onClick={onClose}
              className={TALL_BUTTON_CLASS_NAME}
            >
              {t`Zamknij`}
            </Button>
          </div>
        }
      >
        <div id={descriptionId} className="flex flex-col gap-2">
          {typeLabel && <p className="sr-only">{i18n._(typeLabel)}</p>}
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
        {details.websiteUrl && (
          <a
            href={details.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-3 inline-block text-sm font-bold text-gi-primary underline underline-offset-2 ${FOCUS_CLASS_NAME}`}
          >
            {t`Strona internetowa`}
          </a>
        )}
      </Modal>
    </DialogPortal>
  );
};
