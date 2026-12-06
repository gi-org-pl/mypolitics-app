import { useLingui } from "@lingui/react";
import { use, useEffect, useState } from "react";

import { SURVEY_SESSION_CONFIG } from "@/constants/survey";
import { requestResultLink } from "@/services/api/client/requestResultLink";
import { ResultLinkOutcome, type SurveySessionApi } from "@/types/survey";
import { isOneOf } from "@/utils/array/isOneOf";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";

import { STORED_HAND_IN_STATES } from "../SurveyQuestionnaireResultsCalculation.constants";
import {
  type HandInState,
  ResultLinkState,
} from "../SurveyQuestionnaireResultsCalculation.types";
import { getResultLinkInput } from "./getResultLinkInput";

// Step 2: the link to the result is asked for once the result is stored -
// never before, so never for a result that does not exist - and only when the
// session holds an address and sending is set up.
//
// One session asks for one link at most, because a repeat after a lost reply
// would mail the link twice. The address is taken out of the session at the
// moment the request is made, which keeps that true through a retry and a
// remount: the request holds the only copy until it has answered. It is not
// cancelled when the phase is left - it may already have reached the
// endpoint - and its outcome is then simply not heard. The call keeps the
// request alive through a reload of the page too; the page that comes back
// holds no address, asks for nothing and cannot tell how the request ended.
// A local run (`LocalSessionContext`) never asks: its result is not stored.
export const useResultLink = (
  { session, setEmail }: Pick<SurveySessionApi, "session" | "setEmail">,
  handIn: HandInState,
): ResultLinkState => {
  const { i18n } = useLingui();
  const isLocal = use(LocalSessionContext) !== undefined;
  const [link, setLink] = useState<ResultLinkState>(ResultLinkState.None);
  const isStored = isOneOf(STORED_HAND_IN_STATES, handIn);

  useEffect(() => {
    const input = getResultLinkInput(session, i18n.locale);

    if (
      isLocal ||
      link !== ResultLinkState.None ||
      !isStored ||
      input === undefined ||
      !SURVEY_SESSION_CONFIG.isEmailSendingSetUp
    ) {
      return;
    }

    setLink(ResultLinkState.Pending);
    setEmail(null);
    requestResultLink(input).then((outcome) =>
      setLink(
        outcome === ResultLinkOutcome.Accepted
          ? ResultLinkState.Accepted
          : ResultLinkState.NotSent,
      ),
    );
  }, [isLocal, link, isStored, session, i18n, setEmail]);

  return link;
};
