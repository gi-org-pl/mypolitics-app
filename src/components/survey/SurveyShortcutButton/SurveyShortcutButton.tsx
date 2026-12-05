import { Button } from "@gi-org-pl/athena";
import { twMerge } from "tailwind-merge";

import { SurveyShortcutKey } from "@/components/survey/SurveyShortcutKey/SurveyShortcutKey";
import { useKeyShortcut } from "@/utils/survey/shortcuts/useKeyShortcut";

import type { SurveyShortcutButtonProps } from "./SurveyShortcutButton.types";

// An Athena button of the questionnaire that a key presses too
// (`useKeyShortcut`): it names the key in `aria-keyshortcuts` and shows it in
// a key cap while Ctrl or Meta is held, as the answers show their numbers.
export const SurveyShortcutButton = ({
  shortcut,
  hintPlacement = "inline",
  className,
  children,
  ...props
}: SurveyShortcutButtonProps) => {
  const { ref, isHintShown } = useKeyShortcut<HTMLButtonElement>(shortcut);

  return (
    <Button
      {...props}
      ref={ref}
      aria-keyshortcuts={shortcut}
      className={twMerge(hintPlacement === "below" && "relative", className)}
    >
      {children}
      {isHintShown && (
        <SurveyShortcutKey shortcut={shortcut} placement={hintPlacement} />
      )}
    </Button>
  );
};
