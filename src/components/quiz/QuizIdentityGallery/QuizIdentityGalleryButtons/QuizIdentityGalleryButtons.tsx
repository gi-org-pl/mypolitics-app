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
// while the row overflows. A button with nowhere to go is off but stays
// focusable (`aria-disabled`, a press does nothing), so a keyboard user who
// steps the row to its end keeps the focus on the button they pressed.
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
        aria-disabled={!canGoBack}
        className={BUTTON_CLASS_NAME}
        onClick={() => {
          if (canGoBack) onBack();
        }}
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
        aria-disabled={!canGoForward}
        className={BUTTON_CLASS_NAME}
        onClick={() => {
          if (canGoForward) onForward();
        }}
      >
        <span
          className={`${ICON_CLASS_NAME} rotate-180`}
          style={getIconMaskStyle(arrowLeftIcon)}
        />
      </Button>
    </div>
  );
};
