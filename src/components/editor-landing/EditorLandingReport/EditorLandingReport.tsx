import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import { FOCUS_ON_DARK_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { EditorLandingReportProps } from "./EditorLandingReport.types";
import { ReportSheet } from "./ReportSheet/ReportSheet";

// The report of the collected results, which the foundation prepares for a
// quiz's author when asked - the app does not make one: the way to ask, and
// beside it a sheet of such a report over sample numbers.
export const EditorLandingReport = ({
  quiz,
  text,
}: EditorLandingReportProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const label = t`Napisz do nas`;

  return (
    <section
      aria-labelledby={headingId}
      className="grid w-full gap-x-12 gap-y-6 overflow-hidden rounded-4xl bg-gi-primary px-4 pt-6 text-white md:px-8 md:pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,40rem)] lg:items-center lg:px-12 lg:pt-12"
    >
      <div className="flex flex-col items-start gap-4 lg:pb-12">
        <p className="rounded-full border border-white/40 px-3 py-1.5 text-sm leading-4 font-bold">
          <Trans>Na życzenie</Trans>
        </p>
        <h2
          id={headingId}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-balance md:text-[40px] md:leading-12"
        >
          <Trans>Raport z&nbsp;zebranych wyników</Trans>
        </h2>
        <p className="text-base leading-5.5 text-pretty md:text-lg md:leading-6.5">
          {text}{" "}
          <Trans>
            Jest bezpłatny, a&nbsp;poprosić o&nbsp;niego można też po starcie
            quizu.
          </Trans>
        </p>
        <Button
          asChild
          type="outlined"
          variant="primary"
          className={`mt-2 h-13 w-full gap-3 border-white bg-white px-6 text-base leading-none font-bold text-gi-primary hover:bg-gi-ash md:w-auto ${FOCUS_ON_DARK_CLASS_NAME}`}
        >
          <a
            href={PATHS.generacjaInnowacjaContact}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t`${label} (otwiera się w nowej karcie)`}
          >
            {label}
            <span
              aria-hidden="true"
              className={`${LINK_ICON_MASK_CLASS_NAME} h-1.75 w-3 -rotate-90 mask-contain`}
              style={getIconMaskStyle(chevronDownIcon)}
            />
          </a>
        </Button>
      </div>
      <ReportSheet quiz={quiz} />
    </section>
  );
};
