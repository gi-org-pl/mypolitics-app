import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import arrowLeftIcon from "@/assets/icons/arrow-left.svg";
import pencilIcon from "@/assets/icons/pencil.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import {
  BUTTON_ICON_MASK_CLASS_NAME,
  LINK_ICON_MASK_CLASS_NAME,
} from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { EditorViewerHeaderProps } from "./EditorViewerHeader.types";

// The way back, the title and, for whoever may change the quiz, the button
// that opens it for editing. On a phone the title takes a row of its own.
export const EditorViewerHeader = ({
  title,
  backLink,
  onEdit,
  isOpening = false,
}: EditorViewerHeaderProps) => {
  const { t } = useLingui();

  return (
    <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-4 py-3 text-gi-primary md:gap-y-1 md:px-6 md:py-5">
      <Link
        to={backLink.to}
        className={`flex min-h-6 w-fit items-center gap-2 rounded-lg text-sm leading-5 font-bold ${FOCUS_CLASS_NAME}`}
      >
        <span
          aria-hidden
          className={`${LINK_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
          style={getIconMaskStyle(arrowLeftIcon)}
        />
        {backLink.label}
      </Link>
      <h1 className="col-span-2 col-start-1 row-start-2 line-clamp-3 text-lg leading-6 font-bold wrap-break-word md:col-span-1 md:text-2xl md:leading-7.5">
        {title ?? t`Bez tytułu`}
      </h1>
      {onEdit && (
        <Button
          type="primary"
          variant="primary"
          isLoading={isOpening}
          disabled={isOpening}
          onClick={onEdit}
          LeftIcon={
            <span
              aria-hidden
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
              style={getIconMaskStyle(pencilIcon)}
            />
          }
          className="col-start-2 row-start-1 gap-2 md:row-span-2"
        >
          <Trans>Edytuj</Trans>
        </Button>
      )}
    </header>
  );
};
