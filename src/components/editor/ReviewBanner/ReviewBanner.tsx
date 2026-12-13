import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import checkmarkIcon from "@/assets/icons/checkmark.svg";
import warningIcon from "@/assets/icons/warning.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { MODERATION_LINK_CLASS_NAME } from "./ReviewBanner.constants";
import type { ReviewBannerProps } from "./ReviewBanner.types";

// Above the tabs: while the quiz waits for review, that it waits, what is
// checked and that editing comes back after withdrawing (one short line on a
// phone) - or, for an admin session's send, which no account's list shows,
// the link to the quiz in the moderation panel instead of the explanation;
// for such a quiz published from here, that it is published, with the same
// link; once it is a draft again, the note the review left, until the next
// send. Nothing otherwise.
export const ReviewBanner = ({
  status,
  note,
  moderationPath,
}: ReviewBannerProps) => {
  const isWaiting = status === "in_review";
  const hasNote = status === "draft" && Boolean(note?.trim());
  const isPublishedHere = status === "approved" && moderationPath !== undefined;

  if (!isWaiting && !hasNote && !isPublishedHere) return null;

  return (
    <div
      role="status"
      className={`mx-4 mb-3 flex items-start gap-3 rounded-xl px-4 py-3 text-gi-primary md:mx-6 md:mb-4 ${isPublishedHere ? "bg-gi-green/12" : "bg-gi-orange/12"}`}
    >
      <span
        aria-hidden
        className={`${ICON_MASK_CLASS_NAME} mt-0.5 size-4 mask-contain ${isPublishedHere ? "text-gi-green" : "text-gi-orange-hover"}`}
        style={getIconMaskStyle(isPublishedHere ? checkmarkIcon : warningIcon)}
      />
      {isPublishedHere ? (
        <p className="flex min-w-0 flex-col gap-0.5 text-sm leading-5">
          <span className="text-base leading-4.75 font-bold">
            <Trans>Quiz opublikowany</Trans>
          </span>
          <Link to={moderationPath} className={MODERATION_LINK_CLASS_NAME}>
            <Trans>Otwórz w panelu moderacji</Trans>
          </Link>
        </p>
      ) : isWaiting && moderationPath ? (
        <p className="flex min-w-0 flex-col gap-0.5 text-sm leading-5">
          <span className="text-base leading-4.75 font-bold">
            <Trans>Quiz czeka na sprawdzenie</Trans>
          </span>
          <Link to={moderationPath} className={MODERATION_LINK_CLASS_NAME}>
            <Trans>Otwórz w panelu moderacji</Trans>
          </Link>
        </p>
      ) : isWaiting ? (
        <p className="flex min-w-0 flex-col gap-0.5 text-sm leading-5">
          <span className="hidden text-base leading-4.75 font-bold md:block">
            <Trans>Quiz czeka na sprawdzenie</Trans>
          </span>
          <span className="hidden md:block">
            <Trans>
              Sprawdzamy, czy pytania są rzeczowe i nikogo nie obrażają, a wynik
              da się uczciwie policzyć. Zwykle trwa to do 3 dni. Edycja wróci po
              wycofaniu.
            </Trans>
          </span>
          <span className="font-bold md:hidden">
            <Trans>Czeka na sprawdzenie. Edycja wróci po wycofaniu.</Trans>
          </span>
        </p>
      ) : (
        <p className="flex min-w-0 flex-col gap-0.5 text-sm leading-5">
          <span className="text-base leading-4.75 font-bold">
            <Trans>Uwagi ze sprawdzenia</Trans>
          </span>
          <span className="whitespace-pre-line wrap-break-word">{note}</span>
        </p>
      )}
    </div>
  );
};
