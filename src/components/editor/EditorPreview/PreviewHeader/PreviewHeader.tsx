import { Badge, Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import arrowLeftIcon from "@/assets/icons/arrow-left.svg";
import resetIcon from "@/assets/icons/reset.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { PreviewHeaderProps } from "./PreviewHeader.types";

// The header of "Wypróbuj": the quiz title with "Nieopublikowany", what the
// page is, "Od początku" and "Wróć do edycji". On a phone the title and the
// badge share the first row and the two buttons the second, going back
// first and as wide as there is room; starting again is a round icon there.
export const PreviewHeader = ({
  title,
  draftId,
  tab,
  onRestart,
}: PreviewHeaderProps) => {
  const { t } = useLingui();

  return (
    <header className="flex flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:gap-4 md:px-6 md:pt-5 md:pb-3">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-3 md:items-center md:justify-start">
          <h1 className="min-w-0 text-xl leading-6 font-bold break-words text-gi-primary md:text-2xl md:leading-7">
            {title?.trim() || t`Bez tytułu`}
          </h1>
          <Badge
            size="regular"
            variant="secondary"
            type="warning"
            className="shrink-0 whitespace-nowrap"
          >
            <Trans>Nieopublikowany</Trans>
          </Badge>
        </div>
        <p className="hidden text-sm leading-4.5 text-gi-dark-gray md:block">
          <Trans>Tak zobaczy go uczestnik. Odpowiedzi nie są zapisywane.</Trans>
        </p>
      </div>
      <div className="flex flex-row-reverse items-center gap-2 md:shrink-0 md:flex-row">
        <Button
          type="outlined"
          variant="primary"
          onClick={onRestart}
          aria-label={t`Od początku`}
          LeftIcon={
            <span
              aria-hidden
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
              style={getIconMaskStyle(resetIcon)}
            />
          }
          className={`size-10 shrink-0 border-gi-dark-ash bg-white p-0 text-base leading-4.75 font-bold text-gi-primary md:w-auto md:px-4 ${FOCUS_CLASS_NAME}`}
        >
          <span className="hidden md:inline">
            <Trans>Od początku</Trans>
          </span>
        </Button>
        <Button
          asChild
          type="primary"
          variant="primary"
          LeftIcon={
            <span
              aria-hidden
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
              style={getIconMaskStyle(arrowLeftIcon)}
            />
          }
          className={`h-10 min-w-0 flex-1 px-4 text-base leading-4.75 font-bold md:flex-none ${FOCUS_CLASS_NAME}`}
        >
          <Link to={PATHS.editorDraft(draftId, tab)}>
            <Trans>Wróć do edycji</Trans>
          </Link>
        </Button>
      </div>
    </header>
  );
};
