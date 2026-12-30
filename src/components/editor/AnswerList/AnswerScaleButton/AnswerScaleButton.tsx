import { Trans } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import type { AnswerScaleButtonProps } from "./AnswerScaleButton.types";

// The full-width action under the answers that adds the steps of the
// agreement scale the question does not have yet, marked with a green and a
// red dot for the two sides of the scale.
export const AnswerScaleButton = ({ onAddScale }: AnswerScaleButtonProps) => (
  <button
    type="button"
    onClick={onAddScale}
    className={`flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full border border-gi-ash px-4 py-2 text-sm leading-4.5 font-bold text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME} ${EDIT_ONLY_CLASS_NAME}`}
  >
    <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-gi-green" />
    <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-gi-red" />
    <Trans>Dodaj skalę zgadzam się / nie zgadzam</Trans>
  </button>
);
