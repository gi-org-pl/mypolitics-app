import { useCallback, useMemo } from "react";
import { type MetaArgs, useParams, useSearchParams } from "react-router";

import { ResultsScreen } from "@/components/results/ResultsScreen/ResultsScreen";
import { COMPARISON_LINK_PARAM } from "@/constants/comparison";
import { decodeComparisonLink } from "@/utils/comparison/link/decodeComparisonLink";
import { withParentMeta } from "@/utils/document/withParentMeta";

// The identifier of a result is a key: whoever has the address can read the
// result. So the address is never to be indexed by a search engine - with a
// comparison link in it or without. The title of the app stays.
export const meta = ({ matches }: MetaArgs) =>
  withParentMeta(matches, [{ name: "robots", content: "noindex" }]);

// The address a result is read at: /results/:resultId. The identifier says
// which result, and it goes nowhere but to the API. A comparison link may
// follow, in the parameter COMPARISON_LINK_PARAM: the result identifiers of
// the people compared with it, which open the comparison tab. Once the link
// was added to a comparison this browser keeps, it leaves the address, so
// the comparison changed after that is the one a reload shows.
//
// The spacing around the screen is the page's, and so is its width: one
// centred sheet, never wider than the two columns of the design need.
export default function ResultsPage() {
  const { resultId = "" } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const link = searchParams.get(COMPARISON_LINK_PARAM);
  const linkIds = useMemo(() => decodeComparisonLink(link), [link]);
  const dropLink = useCallback(
    () =>
      setSearchParams(
        (params) => {
          params.delete(COMPARISON_LINK_PARAM);

          return params;
        },
        { replace: true },
      ),
    [setSearchParams],
  );

  return (
    <div className="mx-auto box-content max-w-178 px-4 pt-4 pb-8 md:pt-8 md:pb-24">
      <ResultsScreen
        resultId={resultId}
        linkIds={linkIds}
        onLinkUsed={dropLink}
      />
    </div>
  );
}
