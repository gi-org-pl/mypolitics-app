import { useEffect } from "react";
import { type MetaArgs, useParams } from "react-router";

import { ResultsScreen } from "@/components/results/ResultsScreen/ResultsScreen";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { withParentMeta } from "@/utils/document/withParentMeta";

// The identifier of a result is a key: whoever has the address can read the
// result. So the address is never to be indexed by a search engine. The
// title of the app stays.
export const meta = ({ matches }: MetaArgs) =>
  withParentMeta(matches, [{ name: "robots", content: "noindex" }]);

// The address a result is read at: /results/:resultId. The identifier says
// which result, and it goes nowhere but to the API.
//
// The spacing around the screen is the page's, and so is its width: one
// centred sheet, never wider than the two columns of the design need.
//
// With analytics allowed, it reports that a result was opened - never which
// one: the identifier is a key to the result.
export default function ResultsPage() {
  const { resultId = "" } = useParams();
  const track = useTrackEvent();

  // Every result opened counts, also one reached from another result; the
  // identifier itself is never sent.
  useEffect(() => {
    if (resultId) track("results_view");
  }, [resultId, track]);

  return (
    <div className="mx-auto box-content max-w-178 px-4 pt-4 pb-8 md:pt-8 md:pb-24">
      <ResultsScreen resultId={resultId} />
    </div>
  );
}
