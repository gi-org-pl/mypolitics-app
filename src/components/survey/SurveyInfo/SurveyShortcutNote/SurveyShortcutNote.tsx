import { Trans } from "@lingui/react/macro";
import { useRef } from "react";

import commandIcon from "@/assets/icons/command.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { isApplePlatform } from "@/utils/dom/isApplePlatform";
import { useHasKeyboard } from "@/utils/dom/useHasKeyboard";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { useShortcutHint } from "@/utils/survey/shortcuts/useShortcutHint";

// The key that shows the shortcuts of the questionnaire while it is held:
// Ctrl, or the Command sign on an Apple keyboard. Its cap is filled for as
// long as they are shown. Nothing without a keyboard, nor in a window as narrow
// as a phone, which has no room for all the notes in one line of text.
export const SurveyShortcutNote = () => {
  const ref = useRef<HTMLParagraphElement>(null);
  const isHeld = useShortcutHint(ref);

  if (!useHasKeyboard()) return null;

  return (
    <p ref={ref} className="hidden items-center gap-2 font-bold md:flex">
      <Trans>Pokaż skróty</Trans>
      <kbd
        data-held={isHeld}
        className={`flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md border px-1 font-sans text-xs leading-none font-bold ${TINT_CLASS_NAME} ${
          isHeld
            ? "border-gi-primary bg-gi-primary text-white"
            : "border-gi-dark-ash bg-white text-gi-primary"
        }`}
      >
        {isApplePlatform() ? (
          <span
            role="img"
            aria-label="Cmd"
            className={`${ICON_MASK_CLASS_NAME} size-3.5 mask-contain forced-colors:bg-[CanvasText]`}
            style={getIconMaskStyle(commandIcon)}
          />
        ) : (
          "Ctrl"
        )}
      </kbd>
    </p>
  );
};
