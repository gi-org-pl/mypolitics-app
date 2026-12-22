import { useLingui } from "@lingui/react/macro";

import { bindNumberRanges } from "@/utils/text/bindNumberRanges";

import type { FundingSentenceProps } from "./FundingSentence.types";

// The funding sentence of a programme as text, whole and in sentence case, as
// the guidelines of NIW-CRSO quote it.
export const FundingSentence = ({ marks }: FundingSentenceProps) => {
  const { i18n } = useLingui();

  return (
    <p className="text-sm leading-5 text-pretty text-gi-primary">
      {i18n._(marks.source)} {bindNumberRanges(i18n._(marks.programme))}
    </p>
  );
};
