import { useLingui } from "@lingui/react/macro";

import { splitNumberRanges } from "@/utils/text/splitNumberRanges";

import type { FundingSentenceProps } from "./FundingSentence.types";

// The funding sentence of a programme as text, whole and in sentence case, as
// the guidelines of NIW-CRSO quote it, to the character: its years are kept on
// one line by style alone.
export const FundingSentence = ({ marks }: FundingSentenceProps) => {
  const { i18n } = useLingui();

  return (
    <p className="text-sm leading-5 text-pretty text-gi-primary">
      {i18n._(marks.source)}{" "}
      {splitNumberRanges(i18n._(marks.programme)).map((part, index) =>
        index % 2 === 1 ? (
          <span key={part} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </p>
  );
};
