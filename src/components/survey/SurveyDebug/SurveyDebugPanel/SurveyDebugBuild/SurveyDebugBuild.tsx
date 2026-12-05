import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { getBuildFacts } from "@/utils/debug/getBuildFacts";

import { BUILD_FACT_LABELS } from "./SurveyDebugBuild.constants";
import { SurveyDebugBuildFact } from "./SurveyDebugBuildFact/SurveyDebugBuildFact";

// What the build was given and the language the app is in.
export const SurveyDebugBuild = () => {
  const { t, i18n } = useLingui();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-2">
      <h3 id={headingId} className="font-bold text-base">
        <Trans>Build</Trans>
      </h3>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
        {getBuildFacts().map(({ id, value }) => (
          <SurveyDebugBuildFact
            key={id}
            label={i18n._(BUILD_FACT_LABELS[id])}
            value={value}
          />
        ))}
        <SurveyDebugBuildFact label={t`Język`} value={i18n.locale} />
      </dl>
    </section>
  );
};
