import { ResultsColumns } from "@/components/results/ResultsColumns/ResultsColumns";
import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";
import { useResultSource } from "@/utils/module-scene/useResultSource";

import type { ComparisonViewProps } from "../../ResultsComparison.types";
import { toModulesComparison } from "./utils/toModulesComparison";
import { toModulesGroup } from "./utils/toModulesGroup";

// The results view of a comparison with friends: every module of the taker,
// laid out as on "Your results", with the result of the first friend laid
// over it - and on the bars of the axes, of a ranking and of the identity
// every friend of a group, each a marker. The header is not part of it: it
// stays the taker's. A module the result of the taker does not draw is not
// drawn for the friend either, and one that fails with the friend laid over
// it is left out, as on "Your results". The taker of an opened pair may be
// somebody else than the person whose result the page is of, so the modules
// explain themselves with the answers of the taker.
export const ComparisonResults = ({
  survey,
  result,
  resolved,
  comparison,
}: ComparisonViewProps) => {
  const source = useResultSource(survey, result);

  return (
    <ResultSourceContext value={source}>
      <ResultsColumns
        modules={resolved.modules}
        comparison={toModulesComparison(comparison)}
        group={toModulesGroup(survey, resolved, comparison.friends)}
      />
    </ResultSourceContext>
  );
};
