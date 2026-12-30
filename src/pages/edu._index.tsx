import { Trans } from "@lingui/react/macro";
import type { MetaArgs } from "react-router";

import { EduGuideTeaser } from "@/components/edu/EduGuideTeaser/EduGuideTeaser";
import { EduHero } from "@/components/edu/EduHero/EduHero";
import { EduQuizzes } from "@/components/edu/EduQuizzes/EduQuizzes";
import { EduSurveyTeaser } from "@/components/edu/EduSurveyTeaser/EduSurveyTeaser";
import { EduUses } from "@/components/edu/EduUses/EduUses";
import { HomeContact } from "@/components/home/HomeContact/HomeContact";
import { FundingMarks } from "@/components/shared/FundingMarks/FundingMarks";
import { QuizListLoadError } from "@/components/shared/QuizListLoadError/QuizListLoadError";
import {
  EDU_DOWNLOADS,
  EDU_GUIDE_FILE_ID,
  EDU_SCENARIOS,
} from "@/constants/edu";
import { EDU_GUIDE_LINK_PATH } from "@/constants/edu-guide";
import { EDU_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { QUIZ_PLACEHOLDER_COUNTS } from "@/constants/quiz-placeholders";
import { quizCatalogueClientLoader } from "@/services/api/quizCatalogueClientLoader";
import { quizCatalogueLoader } from "@/services/api/quizCatalogueLoader";
import type { QuizListPageProps } from "@/types/quiz-catalogue";
import { getEduPageMeta } from "@/utils/edu/getEduPageMeta";
import { getListedDownloads } from "@/utils/edu/getListedDownloads";
import { getQuizzesWithSpecialTag } from "@/utils/quiz-catalogue/getQuizzesWithSpecialTag";
import { useQuizCatalogue } from "@/utils/quiz-list/useQuizCatalogue";

export const meta = ({ matches }: MetaArgs) =>
  getEduPageMeta(EDU_HEAD, PATHS.edu, matches);

// The list is read when the site is built and again in the browser
// (`useQuizCatalogue`), never because the address changed.
export const loader = quizCatalogueLoader;
export const clientLoader = quizCatalogueClientLoader;
export const shouldRevalidate = () => false;

// The guide's file, read once: it is a constant of the app.
const GUIDE_URL = getListedDownloads(EDU_DOWNLOADS).find(
  (file) => file.id === EDU_GUIDE_FILE_ID,
)?.url;

// The landing of the educational section (#751) in the frame of the home
// page: the band, the programme's quizzes and the partners' ones (each group
// only when it has a quiz, and with skeletons until they are read), the
// uses, the guide, the survey, contact and the funding marks.
export default function EduPage({ loaderData }: QuizListPageProps) {
  const { status, quizzes, retry } = useQuizCatalogue(loaderData);
  const isLoading = status === "loading";
  const programme = getQuizzesWithSpecialTag(quizzes, "edu-programme");
  const partners = getQuizzesWithSpecialTag(quizzes, "edu-partner");

  return (
    <div className="mx-auto box-content flex max-w-300 flex-col gap-4 px-4 pt-4 pb-8 md:gap-8 md:pt-8 md:pb-24">
      <EduHero
        quizzes={[...programme, ...partners]}
        scenarioCount={EDU_SCENARIOS.length}
        isLoading={isLoading}
      />
      {status === "failed" && <QuizListLoadError onRetry={retry} />}
      <EduQuizzes
        heading={<Trans>Quizy edukacyjne</Trans>}
        quizzes={programme}
        placeholderCount={QUIZ_PLACEHOLDER_COUNTS.eduProgramme}
        isLoading={isLoading}
      />
      <EduQuizzes
        heading={<Trans>Quizy partnerów</Trans>}
        quizzes={partners}
        placeholderCount={QUIZ_PLACEHOLDER_COUNTS.eduPartners}
        isLoading={isLoading}
      />
      <EduUses />
      <EduGuideTeaser
        scenarios={EDU_SCENARIOS.slice(0, 3)}
        guidePath={EDU_GUIDE_LINK_PATH}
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
