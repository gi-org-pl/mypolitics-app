import { plural } from "@lingui/core/macro";
import { Trans, useLingui } from "@lingui/react/macro";
import type { MetaArgs } from "react-router";

import bookIcon from "@/assets/icons/book.svg";
import clockIcon from "@/assets/icons/clock.svg";
import quizIcon from "@/assets/icons/quiz.svg";
import { DownloadList } from "@/components/edu/DownloadList/DownloadList";
import { EduBand } from "@/components/edu/EduBand/EduBand";
import { EduGuideDownload } from "@/components/edu/EduGuideDownload/EduGuideDownload";
import { EduLessonSteps } from "@/components/edu/EduLessonSteps/EduLessonSteps";
import { EduMaterialsPreview } from "@/components/edu/EduMaterialsPreview/EduMaterialsPreview";
import { EduScenarios } from "@/components/edu/EduScenarios/EduScenarios";
import { InfoCards } from "@/components/edu/InfoCards/InfoCards";
import { HomeContact } from "@/components/home/HomeContact/HomeContact";
import { FundingMarks } from "@/components/shared/FundingMarks/FundingMarks";
import {
  EDU_DOWNLOADS,
  EDU_GUIDE_AUDIENCES,
  EDU_GUIDE_CHAPTERS,
  EDU_GUIDE_FILE_ID,
  EDU_GUIDE_OUTCOMES,
  EDU_SCENARIOS,
} from "@/constants/edu";
import { EDU_GUIDE_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { getEduPageMeta } from "@/utils/edu/getEduPageMeta";
import { getEduQuizzes } from "@/utils/edu/getEduQuizzes";
import { getListedDownloads } from "@/utils/edu/getListedDownloads";
import { toEduScenarioCards } from "@/utils/edu/toEduScenarioCards";

export const meta = ({ matches }: MetaArgs) =>
  getEduPageMeta(EDU_GUIDE_HEAD, PATHS.eduGuide, matches);

// The uploaded files and the cards of the scenarios, read once: they are
// constants of the app.
const FILES = getListedDownloads(EDU_DOWNLOADS);
const GUIDE = FILES.find((file) => file.id === EDU_GUIDE_FILE_ID);
const SCENARIO_CARDS = toEduScenarioCards(
  EDU_SCENARIOS,
  [...getEduQuizzes("programme"), ...getEduQuizzes("partners")],
  FILES,
);

// The guide for civics teachers and youth leaders (#751) in the frame of a
// quiz's landing page: the band with the guide's download, who it is for, a
// lesson step by step with the quiz's screens, the materials as pages, the
// scenarios, the chapters, what a student takes from a lesson, the files,
// the pilot and the funding marks.
export default function EduGuidePage() {
  const { t } = useLingui();
  const scenarioCount = EDU_SCENARIOS.length;

  return (
    <>
      <EduBand
        slug="edu-poradnik"
        title={t`Poradnik myPolitics dla nauczyciela WOS i organizacji`}
        lead={
          <Trans>
            Jak przeprowadzić quiz na lekcji lub w organizacji, jak rozmawiać o
            poglądach i jak omawiać wyniki.
          </Trans>
        }
        facts={[
          { key: "chapters", icon: bookIcon, label: t`6 rozdziałów` },
          {
            key: "scenarios",
            icon: quizIcon,
            label: t({
              message: plural(scenarioCount, {
                one: "# scenariusz lekcji",
                few: "# scenariusze lekcji",
                many: "# scenariuszy lekcji",
                other: "# scenariusza lekcji",
              }),
            }),
          },
          { key: "length", icon: clockIcon, label: t`Lekcja 45 min` },
        ]}
        action={GUIDE && <EduGuideDownload file={GUIDE} />}
      />
      <InfoCards
        heading={<Trans>Dla kogo</Trans>}
        items={EDU_GUIDE_AUDIENCES}
        columns={2}
      />
      <EduLessonSteps />
      <EduMaterialsPreview />
      <EduScenarios cards={SCENARIO_CARDS} />
      <InfoCards
        heading={<Trans>Co jest w poradniku</Trans>}
        items={EDU_GUIDE_CHAPTERS}
      />
      <InfoCards
        heading={<Trans>Po lekcji uczeń</Trans>}
        items={EDU_GUIDE_OUTCOMES}
      />
      <DownloadList
        heading={<Trans>Materiały do pobrania</Trans>}
        files={FILES}
      />
      <div className="mx-auto box-content flex max-w-300 flex-col gap-4 px-4 pt-4 pb-8 md:gap-8 md:px-8 md:pb-24">
        <HomeContact
          heading={
            <Trans>
              Uczysz WOS? W 2027 roku prowadzimy pilotaż w szkołach - zgłoś
              swoją klasę.
            </Trans>
          }
        />
        <FundingMarks />
      </div>
    </>
  );
}
