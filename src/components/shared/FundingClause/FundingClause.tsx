import { Trans, useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";

// The clause of a grant on the authors' responsibility, with the link to the
// description of the task on the foundation's site.
export const FundingClause = () => {
  const { t } = useLingui();
  const linkLabel = t`O projekcie`;

  return (
    <p className="text-xs leading-4.5 text-gi-dark-gray">
      <Trans>
        Treści publikowane w ramach zadania wyrażają wyłącznie poglądy ich
        autorów i nie mogą być utożsamiane z oficjalnym stanowiskiem NIW-CRSO.
      </Trans>{" "}
      <a
        href={PATHS.generacjaInnowacjaGrants}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t`${linkLabel} (otwiera się w nowej karcie)`}
        className={`rounded-sm font-bold text-gi-primary underline ${FOCUS_CLASS_NAME}`}
      >
        {linkLabel}
      </a>
    </p>
  );
};
