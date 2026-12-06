import { useLingui } from "@lingui/react/macro";

import { ResultsColumns } from "@/components/results/ResultsColumns/ResultsColumns";
import { toDrawnPerson } from "@/utils/comparison/people/toDrawnPerson";
import { toDrawnTaker } from "@/utils/comparison/people/toDrawnTaker";

import type { ComparisonViewProps } from "../../ResultsComparison.types";
import { PairMatrix } from "./PairMatrix/PairMatrix";
import { toModulesComparison } from "./utils/toModulesComparison";
import { toModulesGroup } from "./utils/toModulesGroup";
import { toPairRows } from "./utils/toPairRows";

// The results view of a comparison with friends: for a group, the matrix of
// who agrees with whom first - a cell opens the comparison of its pair -
// then every module of the taker, laid out as on
// "Your results", with the result of the first friend laid over it - and on
// the bars of the axes, of a ranking and of the identity every friend of a
// group, each a marker. The
// header is not part of it: it stays the taker's. A module the result of the
// taker does not draw is not drawn for the friend either, and one that fails
// with the friend laid over it is left out, as on "Your results".
export const ComparisonResults = ({
  survey,
  result,
  resolved,
  comparison,
  onPairOpen,
}: ComparisonViewProps) => {
  const { t } = useLingui();
  const { friends } = comparison;

  return (
    <>
      {friends.length > 1 && (
        <PairMatrix
          people={[
            toDrawnTaker(t`Ty`, comparison.taker),
            ...friends.map(toDrawnPerson),
          ]}
          rows={toPairRows(survey, result.answers, friends)}
          onPairOpen={onPairOpen}
        />
      )}
      <ResultsColumns
        modules={resolved.modules}
        comparison={toModulesComparison(comparison)}
        group={toModulesGroup(survey, resolved, friends)}
      />
    </>
  );
};
