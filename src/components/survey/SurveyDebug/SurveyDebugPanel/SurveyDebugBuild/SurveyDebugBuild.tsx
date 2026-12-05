import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { getBuildFacts } from "@/utils/debug/getBuildFacts";

import { BUILD_FACT_LABELS, FLAG_LABELS } from "./SurveyDebugBuild.constants";

// What the build was given and the language the app is in: a flag is on or
// off, an address is printed as it is.
export const SurveyDebugBuild = () => {
  const { i18n } = useLingui();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-2">
      <h3 id={headingId} className="font-bold text-base">
        <Trans>Build</Trans>
      </h3>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
        {getBuildFacts().map(({ id, value }) => (
          <div key={id} className="contents">
            <dt className="text-gi-gray">{i18n._(BUILD_FACT_LABELS[id])}</dt>
            <dd className="min-w-0 wrap-break-word">
              {typeof value === "string"
                ? value
                : i18n._(FLAG_LABELS[value ? "on" : "off"])}
            </dd>
          </div>
        ))}
        <dt className="text-gi-gray">
          <Trans>Język</Trans>
        </dt>
        <dd>{i18n.locale}</dd>
      </dl>
    </section>
  );
};
