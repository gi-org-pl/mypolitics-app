import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { HomePressCard } from "@/components/home/HomePress/HomePressCard/HomePressCard";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import { EDU_PREVIOUS_REPORT } from "./EduSurveyResults.constants";

// What the report is made of and where it will be published, on white: the
// heading and the text on the left, and beside them from the tablet up the card of the previous
// study's report, which opens it on the data site.
export const EduSurveyResults = () => {
  const { i18n } = useLingui();
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="w-full bg-white py-12 md:py-16"
    >
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center md:gap-12`}
      >
        <div className="flex flex-col gap-3 text-gi-primary">
          <h2
            id={headingId}
            className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold md:text-[40px] md:leading-12"
          >
            <Trans>Dane i raport</Trans>
          </h2>
          <p className="text-base leading-5.5 text-gi-dark-gray md:text-lg md:leading-6.5">
            <Trans>
              Raport oprzemy na dwóch źródłach: odpowiedziach z tego badania i
              anonimowych, zbiorczych danych z innych quizów myPolitics.
            </Trans>
          </p>
          <p className="text-base leading-5.5 text-gi-dark-gray md:text-lg md:leading-6.5">
            <Trans>
              Ukaże się w 2027 roku na data.mypolitics.pl, razem z danymi do
              samodzielnej analizy. Tak samo opublikowaliśmy wyniki poprzedniego
              badania.
            </Trans>
          </p>
        </div>
        <HomePressCard
          entry={{
            ...EDU_PREVIOUS_REPORT,
            headline: i18n._(EDU_PREVIOUS_REPORT.headline),
          }}
        />
      </div>
    </section>
  );
};
