import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { Link } from "react-router";

import downloadIcon from "@/assets/icons/download.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FORCED_COLORS_BORDER_CLASS_NAME } from "@/constants/forced-colors";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { getEduFileLabel } from "@/utils/edu/getEduFileLabel";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { EduGuideTeaserProps } from "./EduGuideTeaser.types";
import { EduGuideTeaserScenario } from "./EduGuideTeaserScenario/EduGuideTeaserScenario";

// The guide's section of /edu, built like the editor's section of the home
// page: an ash block with the heading, one line and the link to the guide's
// page beside a white card that lists the lesson scenarios, and the
// download of the guide once it is uploaded. On a phone the card comes
// between the line and the button, which is as wide as the block.
export const EduGuideTeaser = ({
  scenarios,
  guidePath,
  guideFile,
}: EduGuideTeaserProps) => {
  const { t, i18n } = useLingui();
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
          {t`Dla nauczycieli i liderów`}
        </h2>
        <p className="text-base leading-5.5 text-gi-dark-gray md:text-lg md:leading-6.5">
          <Trans>
            Poradnik, gotowe scenariusze lekcji i karty pracy - jak
            przeprowadzić quiz i rozmawiać o wynikach.
          </Trans>
        </p>
        <Link
          to={guidePath}
          className={`self-start rounded-sm text-base leading-5.5 font-bold text-gi-primary underline ${FOCUS_CLASS_NAME}`}
        >
          <Trans>Zobacz wszystkie materiały</Trans>
        </Link>
      </div>
      <ul className="flex w-full min-w-0 flex-col gap-4 rounded-3xl bg-white p-4 shadow-lg md:p-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
        {scenarios.map((scenario) => (
          <EduGuideTeaserScenario key={scenario.id} scenario={scenario} />
        ))}
      </ul>
      {guideFile?.url && (
        <Button
          asChild
          type="primary"
          variant="primary"
          className={`h-13 w-full gap-3 pr-5.5 pl-6 text-base leading-none font-bold lg:w-auto lg:self-start lg:justify-self-start ${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
        >
          <a
            href={guideFile.url}
            download
            onClick={() => sendFileDownloaded(guideFile.id)}
          >
            <Trans>Pobierz poradnik</Trans>
            <span className="font-normal">
              {getEduFileLabel(guideFile, i18n.locale)}
            </span>
            <span
              aria-hidden="true"
              className={`${BUTTON_ICON_MASK_CLASS_NAME} h-4 w-3.75 mask-contain`}
              style={getIconMaskStyle(downloadIcon)}
            />
          </a>
        </Button>
      )}
    </section>
  );
};
