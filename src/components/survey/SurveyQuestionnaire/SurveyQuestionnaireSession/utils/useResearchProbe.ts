import { useLingui } from "@lingui/react";
import { use, useEffect, useState } from "react";

import { getResearchProbe } from "@/services/api/client/getResearchProbe";
import { type ProbeLookup, ProbeLookupStatus } from "@/types/research-probe";
import type { Survey, SurveySession } from "@/types/survey";
import { canCarryProbe } from "@/utils/survey/probe/canCarryProbe";
import { isProbeDue } from "@/utils/survey/probe/isProbeDue";
import { isProbeHandedIn } from "@/utils/survey/probe-hand-in/isProbeHandedIn";
import { isUnderProbeAge } from "@/utils/survey/probe-hand-in/isUnderProbeAge";
import { readRememberedDemographics } from "@/utils/survey/remembered-demographics/readRememberedDemographics";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";

const PENDING: ProbeLookup = { status: ProbeLookupStatus.Pending };
const MISSING: ProbeLookup = { status: ProbeLookupStatus.Missing };

// The survey of a study to offer in this quiz. It is asked for once, on the
// last questions, and nothing waits for it: a reply that comes after the last
// answer means no offer. What was found stays for as long as the screen does,
// in the language it was read in.
//
// There is none in the survey of a study itself and in a quiz tagged to go
// without it, for a browser that has handed it in, for a person already known
// to be too young for it, and in a local run (`LocalSessionContext`), which
// reads nothing.
export const useResearchProbe = (
  survey: Survey,
  session: SurveySession,
): ProbeLookup => {
  const { locale } = useLingui().i18n;
  const [lookup, setLookup] = useState<ProbeLookup>(PENDING);
  const isLocal = use(LocalSessionContext) !== undefined;
  const isAllowed = !isLocal && canCarryProbe(survey);
  const isAsked =
    isAllowed &&
    lookup.status === ProbeLookupStatus.Pending &&
    isProbeDue(survey, session);

  useEffect(() => {
    if (!isAsked) return;

    if (isUnderProbeAge(readRememberedDemographics()?.age)) {
      setLookup(MISSING);

      return;
    }

    const controller = new AbortController();

    void getResearchProbe(locale, controller.signal).then((probe) => {
      if (controller.signal.aborted) return;

      setLookup(
        probe && !isProbeHandedIn(probe.id)
          ? { status: ProbeLookupStatus.Found, survey: probe }
          : MISSING,
      );
    });

    return () => controller.abort();
  }, [isAsked, locale]);

  return isAllowed ? lookup : MISSING;
};
