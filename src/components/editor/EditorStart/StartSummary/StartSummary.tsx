import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { getLanguageName } from "@/utils/language/getLanguageName";
import { SUMMARY_ROWS } from "./StartSummary.constants";
import type { StartSummaryProps } from "./StartSummary.types";
import { StartSummaryRow } from "./StartSummaryRow/StartSummaryRow";

// What the new quiz gets: how many questions, categories, orientations,
// axes and result modules, and its language. Before the chosen way says
// anything it is "Podgląd szkicu" with a dash in every row.
export const StartSummary = ({ counts }: StartSummaryProps) => {
  const { t, i18n } = useLingui();
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-3 rounded-2xl bg-white p-4 md:w-92 md:shrink-0"
    >
      <h2
        id={headingId}
        className="text-base leading-5 font-bold text-gi-primary"
      >
        {counts ? (
          <Trans>Nowy quiz dostanie</Trans>
        ) : (
          <Trans>Podgląd szkicu</Trans>
        )}
      </h2>
      <dl className="flex flex-col">
        {SUMMARY_ROWS.map(({ part, name, hint }) => (
          <StartSummaryRow
            key={part}
            name={i18n._(name)}
            hint={i18n._(hint)}
            value={counts ? i18n.number(counts[part]) : undefined}
          />
        ))}
        <StartSummaryRow
          name={t`Język`}
          value={
            counts ? getLanguageName(counts.language, i18n.locale) : undefined
          }
        />
      </dl>
    </section>
  );
};
