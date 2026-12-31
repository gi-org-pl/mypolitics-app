import { Trans, useLingui } from "@lingui/react/macro";
import type { MetaArgs } from "react-router";

import bookIcon from "@/assets/icons/book.svg";
import lockIcon from "@/assets/icons/lock.svg";
import personIcon from "@/assets/icons/person-glyph.svg";
import { EduBand } from "@/components/edu/EduBand/EduBand";
import { EduSurveyParticipation } from "@/components/edu/EduSurveyParticipation/EduSurveyParticipation";
import { EduSurveyResults } from "@/components/edu/EduSurveyResults/EduSurveyResults";
import { InfoCards } from "@/components/edu/InfoCards/InfoCards";
import { HomeContact } from "@/components/home/HomeContact/HomeContact";
import { FundingMarks } from "@/components/shared/FundingMarks/FundingMarks";
import { StartButton } from "@/components/shared/StartButton/StartButton";
import { EDU_SURVEY_AREAS, EDU_SURVEY_SLUG } from "@/constants/edu";
import { EDU_SURVEY_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { quizCatalogueClientLoader } from "@/services/api/quizCatalogueClientLoader";
import { quizCatalogueLoader } from "@/services/api/quizCatalogueLoader";
import type { QuizListPageProps } from "@/types/quiz-catalogue";
import { getEduPageMeta } from "@/utils/edu/getEduPageMeta";
import { useQuizCatalogue } from "@/utils/quiz-list/useQuizCatalogue";

export const meta = ({ matches }: MetaArgs) =>
  getEduPageMeta(EDU_SURVEY_HEAD, PATHS.eduSurvey, matches);

// The list is read when the site is built and again in the browser
// (`useQuizCatalogue`), never because the address changed.
export const loader = quizCatalogueLoader;
export const clientLoader = quizCatalogueClientLoader;
export const shouldRevalidate = () => false;

// The page of the civic attitudes survey (#751) in the frame of a quiz's
// landing page: the band that starts the survey's quiz, what the survey
// studies, the card of the quiz, what the report is made of and where it
// comes out, contact and the funding marks.
export default function EduSurveyPage({ loaderData }: QuizListPageProps) {
  const { t } = useLingui();
  const { status, quizzes, retry } = useQuizCatalogue(loaderData);

  return (
    <>
      <EduBand
        slug="demokracja-mlodych-2027"
        title={t`Demokracja Młodych 2027`}
        lead={
          <Trans>
            Badamy, jak młodzi w Polsce widzą demokrację i swój udział w niej. Z
            odpowiedzi powstanie raport dla szkół, organizacji i decydentów.
          </Trans>
        }
        facts={[
          { key: "age", icon: personIcon, label: t`Dla osób 16-29 lat` },
          { key: "anonymous", icon: lockIcon, label: t`Anonimowo` },
          { key: "report", icon: bookIcon, label: t`Raport w 2027` },
        ]}
        action={
          <StartButton
            shape="pill"
            tone="white"
            label={<Trans>Weź udział</Trans>}
            to={PATHS.quiz(EDU_SURVEY_SLUG)}
            className="h-14 pr-5.5 pl-6 text-lg"
          />
        }
      />
      <InfoCards heading={<Trans>Co badamy</Trans>} items={EDU_SURVEY_AREAS} />
      <EduSurveyParticipation
        quiz={quizzes.find((quiz) => quiz.slug === EDU_SURVEY_SLUG)}
        status={status}
        onRetry={retry}
      />
      <EduSurveyResults />
      <div className="mx-auto box-content flex max-w-300 flex-col gap-4 px-4 pt-8 pb-8 md:gap-8 md:px-8 md:pb-24">
        <HomeContact
          heading={
            <Trans>
              Chcesz włączyć swoją szkołę lub organizację w badanie?
            </Trans>
          }
        />
        <FundingMarks />
      </div>
    </>
  );
}
