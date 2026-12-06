import { ModuleWrapper } from "@/components/shared/ModuleWrapper/ModuleWrapper";
import { FOCUS_CLASS_NAME } from "@/constants/focus";

import type { InsightCardProps } from "./InsightCard.types";
import { InsightOrientationRow } from "./InsightOrientationRow/InsightOrientationRow";
import { InsightQuestionRow } from "./InsightQuestionRow/InsightQuestionRow";

// One card of where people agree or differ, its mark beside its title: the
// orientations it picked, each a bar of the taker's value with everyone
// else on it, then its questions, each with everyone's answers on the scale
// of the question, and the footer that opens every question of its side. A
// part with nothing to show is left out - the orientations of an
// orientation that answered too little of the quiz to be placed.
export const InsightCard = ({
  title,
  markUrl,
  side,
  people,
  others,
  footer,
  onFooterClick,
}: InsightCardProps) => {
  const { orientations, questions } = side;

  return (
    <ModuleWrapper
      title={
        <span className="flex items-center justify-center gap-2">
          <img src={markUrl} alt="" className="size-5 shrink-0" />
          {title}
        </span>
      }
      ariaLabel={title}
    >
      <div className="flex w-full min-w-0 flex-col gap-4">
        {orientations.length > 0 && (
          <ul className="flex flex-col gap-3">
            {orientations.map((insight) => (
              <InsightOrientationRow
                key={insight.orientation.id}
                insight={insight}
                others={others}
              />
            ))}
          </ul>
        )}
        {orientations.length > 0 && questions.length > 0 && (
          <div className="-mx-4 border-t border-gi-ash" />
        )}
        {questions.length > 0 && (
          <ul className="flex flex-col gap-4">
            {questions.map((insight) => (
              <InsightQuestionRow
                key={insight.question.id}
                insight={insight}
                people={people}
              />
            ))}
          </ul>
        )}
        {onFooterClick && (
          <button
            type="button"
            className={`self-start cursor-pointer rounded-full text-base leading-5 font-bold text-gi-primary underline-offset-2 hover:underline ${FOCUS_CLASS_NAME}`}
            onClick={onFooterClick}
          >
            {footer}
          </button>
        )}
      </div>
    </ModuleWrapper>
  );
};
