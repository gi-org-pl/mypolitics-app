import { useLingui } from "@lingui/react/macro";

import { ModuleWrapper } from "@/components/shared/ModuleWrapper/ModuleWrapper";
import { FOCUS_CLASS_NAME } from "@/constants/focus";

import type { InsightCardProps } from "./InsightCard.types";
import { InsightOrientationRow } from "./InsightOrientationRow/InsightOrientationRow";
import { InsightQuestionRow } from "./InsightQuestionRow/InsightQuestionRow";

// One card of where people agree or differ: the orientations it picked, each
// with everyone's value, then its questions with everyone's answers, and the
// footer that opens every question of its side. A part with nothing to show
// is left out - the orientations of an orientation that answered too little
// of the quiz to be placed.
export const InsightCard = ({
  title,
  side,
  people,
  footer,
  onFooterClick,
}: InsightCardProps) => {
  const { t } = useLingui();
  const { orientations, questions } = side;

  return (
    <ModuleWrapper title={title} ariaLabel={title}>
      <div className="flex w-full min-w-0 flex-col gap-3">
        {orientations.length > 0 && (
          <>
            <h3 className="text-sm leading-4 font-bold text-gi-light-primary">
              {t`Orientacje`}
            </h3>
            <ul className="flex flex-col gap-2">
              {orientations.map((insight) => (
                <InsightOrientationRow
                  key={insight.orientation.id}
                  insight={insight}
                  people={people}
                />
              ))}
            </ul>
          </>
        )}
        {orientations.length > 0 && questions.length > 0 && (
          <div className="border-t border-gi-dark-ash" />
        )}
        {questions.length > 0 && (
          <>
            <h3 className="text-sm leading-4 font-bold text-gi-light-primary">
              {t`Pytania`}
            </h3>
            <ul className="flex flex-col gap-3">
              {questions.map((insight) => (
                <InsightQuestionRow
                  key={insight.question.id}
                  insight={insight}
                  people={people}
                />
              ))}
            </ul>
          </>
        )}
        <button
          type="button"
          className={`self-start cursor-pointer rounded-full text-base leading-5 font-bold text-gi-primary underline-offset-2 hover:underline ${FOCUS_CLASS_NAME}`}
          onClick={onFooterClick}
        >
          {footer}
        </button>
      </div>
    </ModuleWrapper>
  );
};
