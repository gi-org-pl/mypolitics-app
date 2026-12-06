import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { TINT_CLASS_NAME } from "@/constants/motion";

import type { QuestionExplanationProps } from "./QuestionExplanation.types";

// The Opis sub-tab of a question card: the explanation the taker sees under
// the question, as plain text in a field that grows with it.
export const QuestionExplanation = ({
  value,
  onChange,
}: QuestionExplanationProps) => {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm leading-5 font-medium text-gi-primary"
      >
        <Trans>Wyjaśnienie pod pytaniem (opcjonalnie)</Trans>
      </label>
      <textarea
        id={id}
        rows={2}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`field-sizing-content min-h-17.5 w-full resize-y rounded-2xl border border-gi-dark-ash bg-white px-4 py-3.25 text-base leading-5.5 text-gi-primary outline-none focus:border-gi-primary focus:ring-1 focus:ring-gi-primary focus:ring-inset ${TINT_CLASS_NAME}`}
      />
    </div>
  );
};
