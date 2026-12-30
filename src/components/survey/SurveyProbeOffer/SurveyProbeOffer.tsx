import { Button } from "@gi-org-pl/athena";
import { Plural, Trans } from "@lingui/react/macro";

import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { getFinishMinutes } from "@/utils/quiz-facts/getFinishMinutes";
import { getQuizDescription } from "@/utils/survey/getQuizDescription";
import { getQuizFunding } from "@/utils/survey/getQuizFunding";
import { bindShortWords } from "@/utils/text/bindShortWords";
import { toSentence } from "@/utils/text/toSentence";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

import type { SurveyProbeOfferProps } from "./SurveyProbeOffer.types";
import { SurveyProbeOfferFunding } from "./SurveyProbeOfferFunding/SurveyProbeOfferFunding";
import { SurveyProbeOfferPicture } from "./SurveyProbeOfferPicture/SurveyProbeOfferPicture";

// The whole invitation to the survey of a study: the picture, the title and the
// description of the survey, what it takes, what happens to the answers, and
// the two ways on. Everything about the study comes from its survey, so another
// study needs no change here. No result is promised, since the survey gives
// none.
export const SurveyProbeOffer = ({
  survey,
  onTake,
  onPass,
}: SurveyProbeOfferProps) => {
  const heading = toTrimmedText(survey.name);
  const description = toSentence(getQuizDescription(survey));
  const minutes = getFinishMinutes(survey.averageFinishTime);
  const questionCount = survey.questions.length;
  const funding = getQuizFunding(survey.tags);

  return (
    <div className="flex w-full min-w-0 flex-col gap-4 text-gi-primary">
      <SurveyProbeOfferPicture />
      <div className="flex min-w-0 flex-col gap-2 text-base leading-5.5 wrap-break-word">
        <h2 className="font-(family-name:--font-family-poppins) text-2xl leading-7.5 font-bold text-balance md:text-[28px] md:leading-9">
          {heading ? (
            bindShortWords(heading)
          ) : (
            <Trans>W&nbsp;tym badaniu brakuje Twojego głosu</Trans>
          )}
        </h2>
        <p>
          {description && <>{bindShortWords(description)} </>}
          {questionCount > 0 && minutes !== undefined && (
            <>
              <Trans>
                Mamy dla Ciebie{" "}
                <strong>
                  <Plural
                    value={questionCount}
                    one="#&nbsp;pytanie"
                    few="#&nbsp;pytania"
                    many="#&nbsp;pytań"
                    other="#&nbsp;pytania"
                  />
                </strong>
                , które{" "}
                <Plural
                  value={questionCount}
                  one="zajmie"
                  few="zajmą"
                  many="zajmą"
                  other="zajmą"
                />{" "}
                Ci maks. <strong>{minutes}&nbsp;min</strong>.
              </Trans>{" "}
            </>
          )}
          {questionCount > 0 && minutes === undefined && (
            <>
              <Trans>
                Mamy dla Ciebie{" "}
                <strong>
                  <Plural
                    value={questionCount}
                    one="#&nbsp;pytanie"
                    few="#&nbsp;pytania"
                    many="#&nbsp;pytań"
                    other="#&nbsp;pytania"
                  />
                </strong>
                .
              </Trans>{" "}
            </>
          )}
          <Trans>
            Odpowiedzi nie zostaną zapisane do wyników obecnego quizu.
          </Trans>
        </p>
      </div>
      <div className="flex w-full flex-wrap gap-2">
        <Button
          type="primary"
          variant="primary"
          onClick={onTake}
          className={`${TALL_BUTTON_CLASS_NAME} grow whitespace-nowrap max-[359px]:px-2.75`}
        >
          {minutes === undefined ? (
            <Trans>Wypełniam</Trans>
          ) : (
            <Trans>Mam {minutes}&nbsp;min, wypełniam</Trans>
          )}
        </Button>
        <Button
          type="ghost"
          variant="primary"
          onClick={onPass}
          className={`${TALL_BUTTON_CLASS_NAME} grow bg-gi-dark-ash whitespace-nowrap max-[359px]:px-2.75 text-gi-primary hover:bg-gi-ash-hover`}
        >
          <Trans>Pomiń</Trans>
        </Button>
      </div>
      {funding.length > 0 && <SurveyProbeOfferFunding funding={funding} />}
    </div>
  );
};
