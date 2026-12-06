import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { SurveyDebugAxes } from "./SurveyDebugAxes/SurveyDebugAxes";
import { SurveyDebugLeader } from "./SurveyDebugLeader/SurveyDebugLeader";
import { SurveyDebugRanking } from "./SurveyDebugRanking/SurveyDebugRanking";
import type { SurveyDebugResultProps } from "./SurveyDebugResult.types";

// What the answers add up to so far: the progress, the leader as the result
// screen would name it, every orientation by its value, and the axes.
export const SurveyDebugResult = ({
  result,
  done,
  all,
}: SurveyDebugResultProps) => {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-2">
      <h3 id={headingId} className="font-bold text-base">
        <Trans>Wynik na żywo</Trans>
      </h3>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
        <dt className="text-gi-gray">
          <Trans>Postęp</Trans>
        </dt>
        <dd className="tabular-nums">
          {done} / {all}
        </dd>
        <dt className="text-gi-gray">
          <Trans>Lider</Trans>
        </dt>
        <dd>
          <SurveyDebugLeader resolved={result.resolved} />
        </dd>
      </dl>
      <SurveyDebugRanking ranking={result.ranking} />
      <SurveyDebugAxes axes={result.axes} />
    </section>
  );
};
