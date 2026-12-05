import { useLingui } from "@lingui/react/macro";

import { INFO_DIALOG_TEXT_CLASS_NAME } from "@/constants/dialog";
import { FOCUS_CLASS_NAME } from "@/constants/focus";

import { ORIENTATION_TYPE_LABELS } from "../OrientationDetailsDialog.constants";
import type { OrientationDetailsDialogBodyProps } from "../OrientationDetailsDialog.types";

// What the card tells about the orientation: its kind for assistive
// technology (the head shows it to the eye), its slogan and its description,
// which describe the dialog, and under them a link to its web page. The
// texts are the author's: drawn as text, the line breaks kept.
export const OrientationDetailsDialogBody = ({
  descriptionId,
  type,
  details,
}: OrientationDetailsDialogBodyProps) => {
  const { i18n, t } = useLingui();
  const typeLabel = ORIENTATION_TYPE_LABELS[type];

  return (
    <>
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
    </>
  );
};
