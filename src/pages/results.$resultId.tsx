import { useEffect } from "react";
import { type MetaArgs, useParams } from "react-router";

import { ResultsScreen } from "@/components/results/ResultsScreen/ResultsScreen";
import { RESULT_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { getPageMeta } from "@/utils/document/getPageMeta";

// A result may be indexed (owner, 2026-12-05: "indeksować też wyniki, nie
// zawierają danych osobowych"): its own address is its canonical one, and
// its head names the quiz, never the result.
export const meta = ({ params, matches }: MetaArgs) =>
  getPageMeta(
    {
      head: RESULT_HEAD,
      path: PATHS.result(params.resultId ?? ""),
      isTitleStandalone: true,
    },
    matches,
  );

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
