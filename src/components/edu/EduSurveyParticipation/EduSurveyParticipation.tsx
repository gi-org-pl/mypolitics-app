import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";
import { EDU_SURVEY_WAYS } from "./EduSurveyParticipation.constants";
import { EduSurveyParticipationPhone } from "./EduSurveyParticipationPhone/EduSurveyParticipationPhone";
import { EduSurveyParticipationWay } from "./EduSurveyParticipationWay/EduSurveyParticipationWay";

// How to take part in the survey, on a light band: its two ways as white
// cards and a line on anonymity on the left, and beside them from the wide
// breakpoint (under them before) a phone with a working question of the
// questionnaire.
export const EduSurveyParticipation = () => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="w-full bg-gi-ash py-12 md:py-16"
    >
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-center lg:gap-16`}
      >
        <div className="flex flex-col gap-6 text-gi-primary">
          <h2
            id={headingId}
            className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold md:text-[40px] md:leading-12"
          >
            <Trans>Jak wziąć udział</Trans>
          </h2>
          <ul className="flex flex-col gap-3">
            {EDU_SURVEY_WAYS.map((way) => (
              <EduSurveyParticipationWay key={way.id} way={way} />
            ))}
          </ul>
          <p className="text-base leading-5.5 text-gi-dark-gray">
            <Trans>
              Odpowiedzi są anonimowe. Do raportu liczą się tylko kompletne
              kwestionariusze.
            </Trans>
          </p>
        </div>
        <div className="flex justify-center">
          <EduSurveyParticipationPhone />
        </div>
      </div>
    </section>
  );
};
