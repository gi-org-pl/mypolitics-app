import { useFocusOnChange } from "@/utils/dom/useFocusOnChange";

import { ComparisonModeSelector } from "./ComparisonModeSelector/ComparisonModeSelector";
import { ComparisonSummary } from "./ComparisonSummary/ComparisonSummary";
import { ComparisonViews } from "./ComparisonViews/ComparisonViews";
import {
  type ComparisonRequest,
  ComparisonStatus,
  type ResultsComparisonProps,
} from "./ResultsComparison.types";
import { useComparisonRequest } from "./utils/hooks/useComparisonRequest";
import { useResultsComparison } from "./utils/hooks/useResultsComparison";
import { toDrawnPerson } from "./utils/toDrawnPerson";

// The content of the comparison tab: the result of the taker held up against
// a friend's, or against an orientation of the quiz.
//
// While no comparison runs it is the mode selector. While one runs it is the
// summary - who is compared, how much they agree, the way out - and under
// it the views of that comparison. Which of the two is drawn
// follows from the state alone, and the state lives in one hook. Nothing
// about the other side is stored: it lasts as long as the open page.
//
// When one takes the place of the other, the control that had the focus is
// gone, so the focus is moved to the new content. A comparison with an
// orientation can also be asked for from elsewhere on the screen (`request`).
export const ResultsComparison = ({
  survey,
  result,
  resolved,
  request,
}: ResultsComparisonProps & { request?: ComparisonRequest }) => {
  const {
    state,
    orientations,
    chooseMode,
    enterFriendId,
    pickOrientation,
    compareWithOrientation,
    chooseView,
    end,
  } = useResultsComparison({ survey, result, resolved });

  useComparisonRequest(request, compareWithOrientation);
  const isComparing = state.status === ComparisonStatus.Comparing;
  // A comparison asked for from a card takes the focus too when it replaces
  // one that ran: the card and its mark are behind the other tab by then.
  const content = useFocusOnChange<HTMLDivElement>(
    isComparing ? `comparing-${request?.count ?? 0}` : "choosing",
  );

  return (
    <div
      ref={content}
      tabIndex={-1}
      className="flex w-full min-w-0 flex-col gap-4 outline-none @[44rem]:gap-6"
    >
      {state.status === ComparisonStatus.Comparing ? (
        <>
          <ComparisonSummary
            mode={state.other.mode}
            others={[toDrawnPerson(state.other)]}
            score={state.score}
            counts={state.counts}
            onEnd={end}
          />
          <ComparisonViews
            survey={survey}
            result={result}
            resolved={resolved}
            comparison={state}
            onViewChange={chooseView}
          />
        </>
      ) : (
        <ComparisonModeSelector
          state={state}
          resultId={result.id}
          orientations={orientations}
          orientationLabel={resolved.header?.compareLabel}
          onModeChange={chooseMode}
          onFriendIdChange={enterFriendId}
          onOrientationPick={pickOrientation}
        />
      )}
    </div>
  );
};
