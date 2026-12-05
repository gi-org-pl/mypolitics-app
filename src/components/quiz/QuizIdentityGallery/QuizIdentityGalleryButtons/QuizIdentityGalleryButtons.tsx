import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import arrowLeftIcon from "@/assets/icons/arrow-left.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuizIdentityGalleryButtonsProps } from "./QuizIdentityGalleryButtons.types";

const BUTTON_CLASS_NAME = `size-12 hover:bg-gi-primary/10 disabled:opacity-40 ${FOCUS_CLASS_NAME}`;
const ICON_CLASS_NAME = `${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`;

// The previous and next buttons of the gallery, from the tablet up and only
// while the row overflows; a button with nowhere to go is off.
export const QuizIdentityGalleryButtons = ({
  canGoBack,
  canGoForward,
  onBack,
  onForward,
}: QuizIdentityGalleryButtonsProps) => {
  const { t } = useLingui();

  if (!canGoBack && !canGoForward) return null;

  return (
    <div className="hidden shrink-0 gap-2 md:flex">
      <Button
        type="outlined"
        variant="primary"
        isIconButton
        aria-label={t`Poprzednie tożsamości`}
        disabled={!canGoBack}
        className={BUTTON_CLASS_NAME}
        onClick={onBack}
      >
        <span
          className={ICON_CLASS_NAME}
          style={getIconMaskStyle(arrowLeftIcon)}
        />
      </Button>
      <Button
        type="outlined"
        variant="primary"
        isIconButton
        aria-label={t`Następne tożsamości`}
        disabled={!canGoForward}
        className={BUTTON_CLASS_NAME}
        onClick={onForward}
      >
        <span
          className={`${ICON_CLASS_NAME} rotate-180`}
          style={getIconMaskStyle(arrowLeftIcon)}
        />
      </Button>
    </div>
  );
};
