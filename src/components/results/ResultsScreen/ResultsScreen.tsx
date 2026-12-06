import { useDocumentTitle } from "@/utils/dom/useDocumentTitle";

import {
  type ResultsScreenProps,
  ResultsScreenStatus,
} from "./ResultsScreen.types";
import { ResultsScreenContent } from "./ResultsScreenContent/ResultsScreenContent";
import { ResultsScreenNotice } from "./ResultsScreenNotice/ResultsScreenNotice";
import { ResultsScreenSkeleton } from "./ResultsScreenSkeleton/ResultsScreenSkeleton";
import { getQuizName } from "./utils/getQuizName";
import { useResultsScreenState } from "./utils/useResultsScreenState";

// The screen a result is read on. It reads the result and its quiz itself,
// and only chooses what stands for the state that reading is in: the result,
// its skeleton while it is on the way, or the notice of a state that has none
// to show. The document is titled
// with the name of the quiz once the quiz is read. Another result is another
// screen: nothing of the one before is carried over. A comparison link of the
// address goes to the comparison tab.
export const ResultsScreen = ({
  resultId,
  linkPeople,
  onLinkUsed,
}: ResultsScreenProps) => {
  const { state, retry } = useResultsScreenState(resultId);

  useDocumentTitle(getQuizName(state));

  if (state.status === ResultsScreenStatus.Ready) {
    return (
      <ResultsScreenContent
        key={state.result.id}
        survey={state.survey}
        result={state.result}
        resolved={state.resolved}
        linkPeople={linkPeople}
        onLinkUsed={onLinkUsed}
      />
    );
  }

  return state.status === ResultsScreenStatus.Loading ? (
    <ResultsScreenSkeleton />
  ) : (
    <ResultsScreenNotice status={state.status} onRetry={retry} />
  );
};
