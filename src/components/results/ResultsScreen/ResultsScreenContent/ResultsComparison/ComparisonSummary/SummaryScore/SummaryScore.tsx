import { useLingui } from "@lingui/react/macro";

import { ComparisonMode } from "@/types/comparison";

import type { SummaryScoreProps } from "./SummaryScore.types";

// The overall agreement as one sentence, in the plural form for people and
// in the singular form, said to the taker alone, for an orientation. An
// orientation also says how many questions it has an answer to, since it is
// compared on those only. Without a score the sentence says that nothing can
// be compared.
export const SummaryScore = ({ mode, score, counts }: SummaryScoreProps) => {
  const { t } = useLingui();
  const isOrientation = mode === ComparisonMode.Orientation;
  const { answered, total } = counts;
  let sentence = t`Nie ma pytań do porównania`;

  if (score !== undefined) {
    sentence = isOrientation
      ? t`Zgadzasz się w ${score}%`
      : t`Zgadzacie się w ${score}%`;
  }

  return (
    <>
      <p className="text-2xl leading-7.5 font-bold wrap-break-word text-gi-primary">
        {sentence}
      </p>
      {isOrientation && (
        <p className="text-sm leading-5 text-gi-light-primary">
          {t`Odpowiedzi na ${answered} z ${total} pytań`}
        </p>
      )}
    </>
  );
};
