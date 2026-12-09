import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { Link } from "react-router";

import arrowIcon from "@/assets/icons/arrow-right.svg";
import reportPicture from "@/assets/images/edu/mlodzi-wyborcy-2025-report.png";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FORCED_COLORS_BORDER_CLASS_NAME } from "@/constants/forced-colors";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { EduSurveyTeaserProps } from "./EduSurveyTeaser.types";

// The survey's section of /edu, in the layout of the editor's section of the
// home page: the heading, one line and the way to the survey's page beside a
// white card with the head of the report of the previous study, as it is
// published on the data site.
export const EduSurveyTeaser = ({ surveyPath }: EduSurveyTeaserProps) => {
  const { t } = useLingui();
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="grid w-full grid-cols-1 gap-4 rounded-4xl bg-gi-ash p-4 md:gap-6 md:p-8 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:gap-x-12 lg:px-12 lg:py-10"
    >
      <div className="flex flex-col gap-2 md:gap-3 lg:self-end">
        <h2
          id={headingId}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
        >
          {t`Demokracja Młodych 2027`}
        </h2>
        <p className="text-base leading-5.5 text-gi-dark-gray md:text-lg md:leading-6.5">
          <Trans>
            Badamy, jak młodzi w Polsce widzą demokrację i swój udział w niej.
            Kontynuujemy Młodych Wyborców 2025.
          </Trans>
        </p>
      </div>
      <div className="flex w-full min-w-0 items-center rounded-3xl bg-white p-4 shadow-lg md:p-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
        <img
          src={reportPicture}
          alt={t`Raport Młodzi Wyborcy 2025 - poglądy młodych Polek i Polaków`}
          width={800}
          height={300}
          className="h-auto w-full rounded-xl"
        />
      </div>
      <Button
        asChild
        type="primary"
        variant="primary"
        className={`h-13 w-full gap-3 pr-5.5 pl-6 text-base leading-none font-bold lg:w-auto lg:self-start lg:justify-self-start ${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <Link to={surveyPath}>
          <Trans>Dowiedz się więcej</Trans>
          <span
            aria-hidden="true"
            className={`${BUTTON_ICON_MASK_CLASS_NAME} h-3.5 w-4 mask-contain`}
            style={getIconMaskStyle(arrowIcon)}
          />
        </Link>
      </Button>
    </section>
  );
};
