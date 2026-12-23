import { useLingui } from "@lingui/react";
import { useId, useState } from "react";

import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import { SurveyShortcutKey } from "@/components/survey/SurveyShortcutKey/SurveyShortcutKey";
import { useKeyShortcut } from "@/utils/survey/shortcuts/useKeyShortcut";

import {
  EXPLANATION_FALLBACK,
  EXPLANATION_PREVIEW_ELLIPSIS,
  EXPLANATION_TRIGGER_PHRASES,
} from "./SurveyQuestionExplanation.constants";
import type { SurveyQuestionExplanationProps } from "./SurveyQuestionExplanation.types";
import { getExplanationPreview } from "./utils/getExplanationPreview";

// The explanation of a question, folded under its bubble: a press or Space
// opens and closes it, and the key shows below it while Ctrl or Meta is held.
export const SurveyQuestionExplanation = ({
  explanation,
  isInitiallyOpen = false,
}: SurveyQuestionExplanationProps) => {
  const { i18n } = useLingui();
  const [isOpen, setIsOpen] = useState(isInitiallyOpen);
  const panelId = useId();
  const { ref, isHintShown } = useKeyShortcut<HTMLButtonElement>("Space");
  const preview =
    getExplanationPreview(
      explanation,
      EXPLANATION_TRIGGER_PHRASES.map((phrase) => i18n._(phrase)),
      i18n._(EXPLANATION_PREVIEW_ELLIPSIS),
    ) ?? i18n._(EXPLANATION_FALLBACK);

  return (
    <div className="w-full px-6">
      <div
        className={`relative grid rounded-b-2xl bg-gi-primary transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "grid-rows-[auto_1fr]" : "grid-rows-[auto_0fr]"
        }`}
      >
        <button
          ref={ref}
          type="button"
          aria-keyshortcuts="Space"
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="col-start-1 row-start-1 min-w-0 cursor-pointer self-start px-3 py-2 text-left outline-none after:absolute after:inset-0 after:rounded-b-2xl after:content-[''] focus-visible:after:ring-[3px] focus-visible:after:ring-white/75 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-transparent focus-visible:after:ring-inset"
          onClick={() => setIsOpen((wasOpen) => !wasOpen)}
        >
          <span
            className={`flex h-3.5 items-center justify-between gap-1 transition-opacity duration-100 motion-reduce:transition-none ${
              isOpen ? "opacity-0" : "opacity-100 delay-200"
            }`}
          >
            <span className="min-w-0 truncate text-sm leading-[17px] font-bold text-white/75">
              {preview}
            </span>
            <span
              aria-hidden="true"
              data-testid="survey-question-explanation-chevron"
              className="h-[7px] w-3 shrink-0 bg-white/75 forced-colors:bg-[ButtonText]"
              style={{
                mask: `url("${chevronDownIcon}") center / contain no-repeat`,
                WebkitMask: `url("${chevronDownIcon}") center / contain no-repeat`,
              }}
            />
          </span>
        </button>
        <div
          // Opening waits for the preview to fade out (100ms), so the two texts
          // never show through each other.
          id={panelId}
          aria-hidden={!isOpen}
          className={`pointer-events-none col-start-1 row-span-2 row-start-1 min-h-0 overflow-hidden rounded-b-2xl transition-[opacity,visibility] ease-out motion-reduce:transition-none ${
            isOpen
              ? "visible opacity-100 delay-100 duration-200"
              : "invisible opacity-0 duration-300"
          }`}
        >
          <p
            className={`mask-[linear-gradient(to_bottom,#000_50%,transparent)] mask-size-[100%_200%] mask-no-repeat p-2 text-left text-sm leading-[17px] font-semibold wrap-break-word whitespace-pre-line text-white transition-[mask-position,-webkit-mask-position] duration-300 ease-in motion-reduce:transition-none ${
              isOpen ? "mask-top" : "mask-bottom"
            }`}
          >
            {explanation}
          </p>
        </div>
        {isHintShown && (
          <SurveyShortcutKey shortcut="Space" placement="below" />
        )}
      </div>
    </div>
  );
};
