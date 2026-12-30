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
import {
  EDU_SURVEY,
  EDU_SURVEY_AREAS,
  EDU_SURVEY_TIMELINE,
} from "@/constants/edu";
import { EDU_SURVEY_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { getEduPageMeta } from "@/utils/edu/getEduPageMeta";

export const meta = ({ matches }: MetaArgs) =>
  getEduPageMeta(EDU_SURVEY_HEAD, PATHS.eduSurvey, matches);

// The page of the civic attitudes survey (#751) in the frame of a quiz's
// landing page: the band, what the survey studies, how to take part, the
// timeline, where the results come out, contact and the funding marks.
// Until the questionnaire is published the page only announces the survey:
// it has no way to take part and no timeline, which claim answers are being
// collected. Once it is, those return and the band starts it.
export default function EduSurveyPage() {
  const { t } = useLingui();
  const isLive = EDU_SURVEY.state === "live";

  return (
    <>
      <EduBand
        slug="demokracja-mlodych-2027"
        title={t`Demokracja Młodych 2027`}
        lead={
          isLive ? (
            <Trans>
              Badamy, jak młodzi w Polsce widzą demokrację i swój udział w niej.
              Każda odpowiedź to głos w raporcie dla szkół, organizacji i
              decydentów.
            </Trans>
          ) : (
            <Trans>
              Badamy, jak młodzi w Polsce widzą demokrację i swój udział w niej.
              Ankieta rusza wkrótce, a wyniki trafią do raportu dla szkół,
              organizacji i decydentów.
            </Trans>
          )
        }
        facts={[
          { key: "age", icon: personIcon, label: t`Dla osób 15-29 lat` },
          { key: "anonymous", icon: lockIcon, label: t`Anonimowo` },
          { key: "report", icon: bookIcon, label: t`Raport w 2027` },
        ]}
        action={
          EDU_SURVEY.state === "live" && (
            <StartButton
              shape="pill"
              tone="white"
              label={<Trans>Weź udział</Trans>}
              to={EDU_SURVEY.startPath}
              className="h-14 pr-5.5 pl-6 text-lg"
            />
          )
        }
      />
      <InfoCards heading={<Trans>Co badamy</Trans>} items={EDU_SURVEY_AREAS} />
      {isLive && <EduSurveyParticipation />}
      {isLive && (
        <InfoCards
          heading={<Trans>Harmonogram</Trans>}
          items={EDU_SURVEY_TIMELINE}
        />
      )}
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
