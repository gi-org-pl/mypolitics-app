import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { useQuizSizeFacts } from "@/utils/quiz-facts/useQuizSizeFacts";
import { getQuizDescription } from "@/utils/survey/getQuizDescription";
import { getQuizFunding } from "@/utils/survey/getQuizFunding";

import type { SurveyProbeOfferProps } from "./SurveyProbeOffer.types";
import { SurveyProbeOfferFunding } from "./SurveyProbeOfferFunding/SurveyProbeOfferFunding";
import { SurveyProbeOfferPicture } from "./SurveyProbeOfferPicture/SurveyProbeOfferPicture";

// The whole invitation to the survey of a study: the picture, what the study
// is about in the words of its authors, what it takes, what happens to the
// answers, and two buttons of one size. No result is promised, since the
// survey gives none.
export const SurveyProbeOffer = ({
  survey,
  onTake,
  onPass,
}: SurveyProbeOfferProps) => {
  const size = useQuizSizeFacts(survey)
    .map(({ label }) => label)
    .join(", ");
  const about = getQuizDescription(survey) ?? survey.name;
  const funding = getQuizFunding(survey.tags);

  return (
    <div className="flex w-full min-w-0 flex-col gap-4 text-gi-primary">
      <SurveyProbeOfferPicture />
      <div className="flex min-w-0 flex-col gap-2 text-base leading-5.5 wrap-break-word">
        <h2 className="font-(family-name:--font-family-poppins) text-2xl leading-7.5 font-bold text-balance md:text-[28px] md:leading-9">
          <Trans>W&nbsp;tym badaniu brakuje Twojego głosu</Trans>
        </h2>
        {about && <p>{about}</p>}
        <p>
          {size && <strong className="font-bold">{size}. </strong>}
          <Trans>Odpowiedzi zapiszemy osobno, bez wyniku quizu.</Trans>
        </p>
      </div>
      <div className="flex w-full flex-wrap gap-2">
        <Button
          type="primary"
          variant="primary"
          onClick={onTake}
          className={`${TALL_BUTTON_CLASS_NAME} grow basis-0 whitespace-nowrap`}
        >
          <Trans>Biorę udział</Trans>
        </Button>
        <Button
          type="ghost"
          variant="primary"
          onClick={onPass}
          className={`${TALL_BUTTON_CLASS_NAME} grow basis-0 bg-gi-dark-ash whitespace-nowrap text-gi-primary hover:bg-gi-ash-hover`}
        >
          <Trans>Przejdź do wyniku</Trans>
        </Button>
      </div>
      {funding.length > 0 && <SurveyProbeOfferFunding funding={funding} />}
    </div>
  );
};
