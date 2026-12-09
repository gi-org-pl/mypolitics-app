import { useLingui } from "@lingui/react/macro";

import type { QuestionTextFieldProps } from "./QuestionTextField.types";

// The text of a question, typed in place under the card's top row: bold
// text with no box of its own, the card's edge showing that it is edited.
// Enter ends the line - a question is one paragraph that wraps; the text
// area takes its height from an invisible copy of its text in the same grid
// cell. An empty question says "Wpisz treść pytania", dimmed.
export const QuestionTextField = ({
  text,
  isReadOnly,
  onChange,
  onFocus,
}: QuestionTextFieldProps) => {
  const { t } = useLingui();
  const placeholder = t`Wpisz treść pytania`;

  return (
    <label className="flex cursor-text px-4 py-3.5">
      <span
        data-value={text || placeholder}
        className="grid w-full min-w-0 text-base leading-5.25 font-bold wrap-break-word text-gi-primary after:invisible after:whitespace-pre-wrap after:content-[attr(data-value)] after:[grid-area:1/1]"
      >
        <textarea
          rows={1}
          cols={1}
          value={text}
          readOnly={isReadOnly}
          aria-label={t`Treść pytania`}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          onFocus={onFocus}
          onKeyDown={(event) => {
            if (event.key === "Enter") event.preventDefault();
          }}
          className="w-full min-w-0 resize-none overflow-hidden bg-transparent outline-none [grid-area:1/1] placeholder:text-gi-primary/45"
        />
      </span>
    </label>
  );
};
