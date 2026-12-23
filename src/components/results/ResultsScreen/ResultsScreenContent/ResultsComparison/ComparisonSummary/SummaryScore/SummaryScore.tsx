import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import { ComparisonMode } from "@/types/comparison";

import type { SummaryScoreProps } from "./SummaryScore.types";

// The overall agreement as one sentence, in the plural form for people. For
// an orientation it is the taker's match with it, the number the result's
// ranking gives it, in a short label rather than a sentence. When the
// viewer is not one of the people - a link opened by someone who is not in
// it - the sentence speaks of them instead of to them. An
// orientation also says how many questions it has an answer to, since it is
// compared on those only. Without a score the sentence says that nothing can
// be compared.
export const SummaryScore = ({
  mode,
  score,
  counts,
  isViewerIn = true,
}: SummaryScoreProps) => {
  const { t } = useLingui();
  const isOrientation = mode === ComparisonMode.Orientation;
  const { answered, total } = counts;
  let sentence = t`Nie ma pytań do porównania`;

  if (score !== undefined) {
    if (isOrientation) {
      sentence = t`Dopasowanie ${score}%`;
    } else {
      sentence = isViewerIn
        ? t`Zgadzacie się w ${score}%`
        : t`Zgadzają się w ${score}%`;
    }
  }

  return (
    <>
      <p className="text-2xl leading-7.5 font-bold wrap-break-word text-gi-primary">
        {sentence}
      </p>
      {isOrientation && (
        <p className="text-sm leading-5 text-gi-light-primary">
          {t`Odpowiedzi na ${answered} z ${plural(total, { one: "# pytania", few: "# pytań", many: "# pytań", other: "# pytania" })}`}
        </p>
      )}
    </>
  );
};
