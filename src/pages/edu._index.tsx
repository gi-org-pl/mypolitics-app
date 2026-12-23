import { Trans } from "@lingui/react/macro";
import type { MetaArgs } from "react-router";

import { EduGuideTeaser } from "@/components/edu/EduGuideTeaser/EduGuideTeaser";
import { EduHero } from "@/components/edu/EduHero/EduHero";
import { EduQuizzes } from "@/components/edu/EduQuizzes/EduQuizzes";
import { EduSurveyTeaser } from "@/components/edu/EduSurveyTeaser/EduSurveyTeaser";
import { EduUses } from "@/components/edu/EduUses/EduUses";
import { HomeContact } from "@/components/home/HomeContact/HomeContact";
import { FundingMarks } from "@/components/shared/FundingMarks/FundingMarks";
import {
  EDU_DOWNLOADS,
  EDU_GUIDE_FILE_ID,
  EDU_SCENARIOS,
} from "@/constants/edu";
import { EDU_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { getEduPageMeta } from "@/utils/edu/getEduPageMeta";
import { getEduQuizzes } from "@/utils/edu/getEduQuizzes";
import { getListedDownloads } from "@/utils/edu/getListedDownloads";

export const meta = ({ matches }: MetaArgs) =>
  getEduPageMeta(EDU_HEAD, PATHS.edu, matches);

// The quizzes of the section and the guide's file, read once: they are
// constants of the app.
const PROGRAMME = getEduQuizzes("programme");
const PARTNERS = getEduQuizzes("partners");
const GUIDE_URL = getListedDownloads(EDU_DOWNLOADS).find(
  (file) => file.id === EDU_GUIDE_FILE_ID,
)?.url;

// The landing of the educational section (#751) in the frame of the home
// page: the band, the programme's quizzes and the partners' ones (each group
// only once it has a quiz), the uses, the guide, the survey, contact and the
// funding marks.
export default function EduPage() {
  return (
    <div className="mx-auto box-content flex max-w-300 flex-col gap-4 px-4 pt-4 pb-8 md:gap-8 md:pt-8 md:pb-24">
      <EduHero
        quizzes={[...PROGRAMME, ...PARTNERS]}
        scenarioCount={EDU_SCENARIOS.length}
      />
      <EduQuizzes
        heading={<Trans>Quizy edukacyjne</Trans>}
        quizzes={PROGRAMME}
      />
      <EduQuizzes heading={<Trans>Quizy partnerów</Trans>} quizzes={PARTNERS} />
      <EduUses />
      <EduGuideTeaser
        scenarios={EDU_SCENARIOS.slice(0, 3)}
        guidePath={PATHS.eduGuide}
        guideUrl={GUIDE_URL}
      />
      <EduSurveyTeaser surveyPath={PATHS.eduSurvey} />
      <HomeContact
        heading={
          <Trans>Chcesz stworzyć quiz ze swoją klasą lub organizacją?</Trans>
        }
      />
      <FundingMarks />
    </div>
  );
}
