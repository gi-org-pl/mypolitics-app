import { Trans } from "@lingui/react/macro";

import { isUnderProbeAge } from "@/utils/survey/probe-hand-in/isUnderProbeAge";

import type { SurveyQuestionnaireProbeNoteProps } from "./SurveyQuestionnaireProbeNote.types";

// Under the result: what became of the answers to the survey of a study, for
// a taker too young for it. There is nothing to say to anybody else.
export const SurveyQuestionnaireProbeNote = ({
  session: { phase, probe, demographics },
}: SurveyQuestionnaireProbeNoteProps) => {
  const isHandingIn =
    phase === "results-calculation" || phase === "short-results";

  return isHandingIn &&
    probe?.isAccepted &&
    isUnderProbeAge(demographics.age) ? (
    <p
      role="status"
      className="text-center text-sm leading-5 wrap-break-word text-gi-primary"
    >
      <Trans>
        Twoich odpowiedzi z badania nie wysłaliśmy i już je usunęliśmy, bo
        obejmuje ono osoby od 16 lat.
      </Trans>
    </p>
  ) : null;
};
