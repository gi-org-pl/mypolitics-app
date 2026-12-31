import { Trans, useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import { QuizHowItWorksAnswerIcon } from "./QuizHowItWorksAnswerIcon/QuizHowItWorksAnswerIcon";
import { QuizHowItWorksCompareIcon } from "./QuizHowItWorksCompareIcon/QuizHowItWorksCompareIcon";
import { QuizHowItWorksResultIcon } from "./QuizHowItWorksResultIcon/QuizHowItWorksResultIcon";
import { QuizHowItWorksStep } from "./QuizHowItWorksStep/QuizHowItWorksStep";

// How a quiz works, kept light near the end of the landing page: three
// steps, in three columns from the tablet up and as rows on a phone, on
// white, and the way to the page that shows how the result is calculated.
export const QuizHowItWorks = () => {
  const { t } = useLingui();

  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex flex-col gap-8`}
      >
        <h2 className="text-center font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12">
          <Trans>Jak to działa</Trans>
        </h2>
        <ol className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          <QuizHowItWorksStep
            icon={<QuizHowItWorksAnswerIcon />}
            title={t`Odpowiadasz`}
            text={t`Na pytania, w swoim tempie.`}
          />
          <QuizHowItWorksStep
            icon={<QuizHowItWorksResultIcon />}
            title={t`Dostajesz wynik`}
            text={t`Od razu, bez rejestracji.`}
          />
          <QuizHowItWorksStep
            icon={<QuizHowItWorksCompareIcon />}
            title={t`Porównujesz się`}
            text={t`Ze znajomymi, kiedy chcesz.`}
          />
        </ol>
        <Link
          to={PATHS.howItWorks}
          className={`inline-flex min-h-6 items-center self-center rounded-sm text-base leading-5.5 font-bold text-gi-primary underline ${FOCUS_CLASS_NAME}`}
        >
          <Trans>Zobacz, jak liczymy wynik</Trans>
        </Link>
      </div>
    </section>
  );
};
