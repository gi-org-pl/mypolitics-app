import { useCallback, useEffect, useMemo } from "react";
import { type MetaArgs, useParams, useSearchParams } from "react-router";

import { ResultsScreen } from "@/components/results/ResultsScreen/ResultsScreen";
import { RESULT_HEAD } from "@/constants/page-heads";
import {
  COMPARISON_LINK_PARAM,
  COMPARISON_NAME_PARAM,
  LEGACY_COMPARISON_LINK_PARAM,
  PATHS,
} from "@/constants/paths";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { decodeComparisonLink } from "@/utils/comparison/link/decodeComparisonLink";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { legacyAddressLoader } from "@/utils/redirects/legacyAddressLoader";

// A result of the legacy app by a database id (#900) leads to the catalogue.
export const clientLoader = legacyAddressLoader;

// A result may be indexed (owner, 2026-12-05: "indeksować też wyniki, nie
// zawierają danych osobowych"): its own address is its canonical one, also
// with a comparison link in it, and its head names the quiz, never the
// result.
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
// which result, and it goes nowhere but to the API. A comparison link may
// follow, in the parameters COMPARISON_LINK_PARAM and COMPARISON_NAME_PARAM
// (or the legacy LEGACY_COMPARISON_LINK_PARAM): the result identifiers of
// the people compared with it and their names, which open the comparison
// tab. Once the link
// was added to a comparison this browser keeps, it leaves the address, so
// the comparison changed after that is the one a reload shows.
//
// The spacing around the screen is the page's, and so is its width: one
// centred sheet, never wider than the two columns of the design need.
//
// With analytics allowed, it reports that a result was opened - never which
// one: the identifier is a key to the result.
export default function ResultsPage() {
  const { resultId = "" } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.toString();
  const linkPeople = useMemo(
    () => decodeComparisonLink(new URLSearchParams(query)),
    [query],
  );
  const dropLink = useCallback(
    () =>
      setSearchParams(
        (params) => {
          params.delete(COMPARISON_LINK_PARAM);
          params.delete(COMPARISON_NAME_PARAM);
          params.delete(LEGACY_COMPARISON_LINK_PARAM);

          return params;
        },
        { replace: true },
      ),
    [setSearchParams],
  );
  const track = useTrackEvent();

  // Every result opened counts, also one reached from another result; the
  // identifier itself is never sent.
  useEffect(() => {
    if (resultId) track("results_view");
  }, [resultId, track]);

  return (
    <div className="mx-auto box-content max-w-178 px-4 pt-4 pb-8 md:pt-8 md:pb-24">
      <ResultsScreen
        resultId={resultId}
        linkPeople={linkPeople}
        onLinkUsed={dropLink}
      />
    </div>
  );
}
