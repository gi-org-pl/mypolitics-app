import { CopyOutcome } from "@/types/common";
import { ComparisonMode } from "@/types/comparison";
import { useFocusOnChange } from "@/utils/dom/useFocusOnChange";
import { ComparisonJoin } from "./ComparisonJoin/ComparisonJoin";
import { ComparisonMissing } from "./ComparisonMissing/ComparisonMissing";
import { ComparisonModeSelector } from "./ComparisonModeSelector/ComparisonModeSelector";
import { ComparisonPair } from "./ComparisonPair/ComparisonPair";
import { ComparisonSummary } from "./ComparisonSummary/ComparisonSummary";
import { ComparisonViews } from "./ComparisonViews/ComparisonViews";
import { FriendEntry } from "./FriendEntry/FriendEntry";
import { ManualLink } from "./ManualLink/ManualLink";
import { OrientationSwitch } from "./OrientationSwitch/OrientationSwitch";

import {
  ComparisonStatus,
  type ResultsComparisonProps,
} from "./ResultsComparison.types";
import { getShownKey } from "./utils/getShownKey";
import { useComparisonRequest } from "./utils/hooks/useComparisonRequest";
import { useEntryFocus } from "./utils/hooks/useEntryFocus";
import { useResultsComparison } from "./utils/hooks/useResultsComparison";
import { useComparisonLink } from "./utils/link/useComparisonLink";

// The content of the comparison tab: the result of the taker held up against
// a friend's, or against an orientation of the quiz.
//
// While no comparison runs it is the mode selector. While one runs it is the
// summary - who is compared, how much they agree, the way out - with, while
// it is open, the entry of one more friend under it, and under them the
// views of that comparison. Which is drawn follows from the state alone, and
// the state lives in one hook. The friends of a comparison are kept in this
// browser only, for this result.
//
// A comparison with friends is saved as a link; one the browser refuses to
// copy is written out to copy by hand. A comparison opened from a link by
// someone who is not in it has a card to join it, and people whose results
// cannot be read are named. A cell of the matrix of a group opens that pair
// in place of the group, until the way back is chosen.
//
// When one takes the place of the other, the control that had the focus is
// gone, so the focus is moved to the new content. A comparison with an
// orientation can also be asked for from elsewhere on the screen (`request`).
export const ResultsComparison = ({
  survey,
  result,
  resolved,
  linkPeople,
  onLinkUsed,
  request,
}: ResultsComparisonProps) => {
  const {
    state,
    orientations,
    people,
    canAddFriend,
    link,
    join,
    orientationChoices,
    orientationGroupLabels,
    chooseMode,
    enterFriendId,
    pickOrientation,
    compareWithOrientation,
    chooseView,
    end,
    openFriendEntry,
    closeFriendEntry,
    enterAnotherFriendId,
    renameFriend,
    removeFriend,
    switchOrientation,
    showQuestions,
    chooseQuestionFilter,
    openPair,
    closePair,
  } = useResultsComparison({
    survey,
    result,
    resolved,
    linkPeople,
    onLinkUsed,
  });
  const { outcome, save } = useComparisonLink(link);

  useComparisonRequest(request, compareWithOrientation);
  // A comparison asked for from a card takes the focus too when it replaces
  // one that ran: the card and its mark are behind the other tab by then.
  const content = useFocusOnChange<HTMLDivElement>(
    getShownKey(state, request?.count),
  );
  const { summaryRef, entryRef } = useEntryFocus(
    state.status === ComparisonStatus.Comparing && Boolean(state.entry),
    state.status === ComparisonStatus.Comparing ? state.friends.length : 0,
  );

  return (
    <div
      ref={content}
      tabIndex={-1}
      className="flex w-full min-w-0 flex-col gap-4 outline-none @[44rem]:gap-6"
    >
      {state.status === ComparisonStatus.Comparing && state.pair ? (
        <ComparisonPair
          pair={state.pair}
          onBack={closePair}
          onViewChange={chooseView}
          onShowQuestions={showQuestions}
          onQuestionFilterChange={chooseQuestionFilter}
        />
      ) : state.status === ComparisonStatus.Comparing ? (
        <>
          <div ref={summaryRef} tabIndex={-1} className="outline-none">
            <ComparisonSummary
              mode={state.other.mode}
              others={people}
              taker={state.taker}
              score={state.score}
              counts={state.counts}
              isLinkCopied={outcome === CopyOutcome.Copied}
              onSaveLink={save}
              onAdd={canAddFriend ? openFriendEntry : undefined}
              onRename={state.friends.length > 0 ? renameFriend : undefined}
              onRemove={state.friends.length > 1 ? removeFriend : undefined}
              onEnd={end}
            />
          </div>
          {link && outcome === CopyOutcome.Failed && <ManualLink link={link} />}
          {state.missing && <ComparisonMissing names={state.missing} />}
          {join && <ComparisonJoin {...join} />}
          {state.other.mode === ComparisonMode.Orientation && (
            <OrientationSwitch
              choices={orientationChoices}
              currentId={state.other.orientation.id}
              onSwitch={switchOrientation}
              onShowAll={end}
            />
          )}
          {state.entry && (
            <FriendEntry
              ref={entryRef}
              resultId={result.id}
              entry={state.entry}
              onFriendIdChange={enterAnotherFriendId}
              onClose={closeFriendEntry}
            />
          )}
          <ComparisonViews
            survey={survey}
            result={result}
            resolved={resolved}
            comparison={state}
            onViewChange={chooseView}
            onShowQuestions={showQuestions}
            onQuestionFilterChange={chooseQuestionFilter}
            onPairOpen={openPair}
          />
        </>
      ) : (
        <>
          {state.status === ComparisonStatus.Choosing && state.missing && (
            <ComparisonMissing names={state.missing} />
          )}
          <ComparisonModeSelector
            state={state}
            resultId={result.id}
            orientations={orientations}
            choices={orientationChoices}
            groupLabels={orientationGroupLabels}
            orientationLabel={resolved.header?.compareLabel}
            onModeChange={chooseMode}
            onFriendIdChange={enterFriendId}
            onOrientationPick={pickOrientation}
          />
        </>
      )}
    </div>
  );
};
