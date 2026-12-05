import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import arrowLeftIcon from "@/assets/icons/arrow-left.svg";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  BUTTON_CLASS_NAME,
  ICON_CLASS_NAME,
} from "./QuizIdentityGalleryButtons.constants";
import type { QuizIdentityGalleryButtonsProps } from "./QuizIdentityGalleryButtons.types";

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
