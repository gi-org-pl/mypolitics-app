import type { SurveyControlsPillProps } from "../SurveyControls.types";
import { SurveyControlsCount } from "./SurveyControlsCount/SurveyControlsCount";
import { getPillContent } from "./utils/getPillContent";
import { getPillTextClassName } from "./utils/getPillTextClassName";

// The pill between the two buttons: the label, the category or the name of
// the quiz, and the number of questions left. A label or a category of several
// words wraps onto a second line before anything is cut - the row of a phone
// is narrower than the one the design draws, and a category is what the taker
// needs to read. The pill keeps its height; the two lines fit in it. The name
// of the quiz, which two lines would fill the pill with, stays on one, and is
// there in full on hover. Below 360px, where a text beside a count would be cut
// to a few letters, the count stands alone and the text is left for screen
// readers.
export const SurveyControlsPill = (props: SurveyControlsPillProps) => {
  const { text, count, isQuizName } = getPillContent(props);
  const hasText = text !== undefined;
  const hasCount = count !== undefined;

  if (!hasText && !hasCount) {
    return null;
  }

  return (
    <div className="flex h-10 min-w-0 items-center gap-1.5 overflow-hidden rounded-full bg-gi-dark-ash px-2 min-[480px]:h-12 min-[480px]:gap-3 min-[480px]:px-3 font-(family-name:--font-family-poppins) text-sm min-[480px]:text-base leading-none font-bold text-gi-primary">
      {hasText && (
        <span
          title={isQuizName ? text : undefined}
          className={`min-w-0 ${getPillTextClassName(text, isQuizName)} ${hasCount ? "max-[359px]:sr-only" : ""}`}
        >
          {text}
        </span>
      )}
      {hasText && hasCount && (
        <span
          aria-hidden="true"
          data-testid="survey-controls-pill-divider"
          className="h-6 w-px shrink-0 bg-gi-primary/25 max-[359px]:hidden"
        />
      )}
      {hasCount && <SurveyControlsCount count={count} />}
    </div>
  );
};
