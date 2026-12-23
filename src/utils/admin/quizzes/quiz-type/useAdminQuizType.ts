import { useCallback, useEffect, useRef, useState } from "react";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import type {
  AdminQuizTypeFailure,
  AdminQuizTypeOutcome,
  SurveyReviewStatus,
  SurveyStatusChange,
  SurveyType,
} from "@/types/admin";

import { saveQuizType } from "./saveQuizType";
import { sendQuizToReview } from "./sendQuizToReview";

interface AdminQuizTypeRequests {
  save: (
    surveyId: string,
    status: SurveyReviewStatus,
    type: SurveyType,
  ) => Promise<AdminQuizTypeOutcome>;
  sendAgain: (surveyId: string) => Promise<boolean>; // whether it is in review
}

interface AdminQuizTypeOptions {
  surveyId: string;
  status?: SurveyReviewStatus; // of the quiz read; none: nothing to save yet
  onSaved: (type: SurveyType) => void;
  onStatusChanged: (change: SurveyStatusChange) => void;
  requests?: AdminQuizTypeRequests;
}

interface TypeStep {
  wanted?: SurveyType;
  isSaving: boolean;
  failure?: AdminQuizTypeFailure;
}

const REQUESTS: AdminQuizTypeRequests = {
  save: (surveyId, status, type) =>
    saveQuizType(getAdminHttpClient(), surveyId, status, type),
  sendAgain: (surveyId) => sendQuizToReview(getAdminHttpClient(), surveyId),
};

// Changing the type of a quiz in its review. The type asked for is there
// while it is saved, one save at a time; a failed one keeps its reason until
// the next step. A quiz a save left a draft (`saveQuizType`) is shown as one,
// and can be sent for review again. An answer that comes once the view shows
// another quiz is ignored.
export const useAdminQuizType = ({
  surveyId,
  status,
  onSaved,
  onStatusChanged,
  requests = REQUESTS,
}: AdminQuizTypeOptions): TypeStep & {
  change: (type: SurveyType) => Promise<void>;
  sendAgain: () => Promise<void>;
} => {
  const [step, setStep] = useState<TypeStep>({ isSaving: false });
  const isSaving = useRef(false);
  const visit = useRef(0);

  useEffect(() => {
    setStep({ isSaving: false });

    return () => {
      visit.current += 1;
      isSaving.current = false;
    };
  }, [surveyId]);

  const change = useCallback(
    async (type: SurveyType) => {
      if (isSaving.current || !status) return;

      const started = visit.current;

      isSaving.current = true;
      setStep({ wanted: type, isSaving: true });

      const outcome = await requests.save(surveyId, status, type);

      if (started !== visit.current) return;

      isSaving.current = false;
      setStep({
        isSaving: false,
        failure: outcome.kind === "saved" ? undefined : outcome,
      });

      if (outcome.kind === "saved") onSaved(type);
      if (outcome.kind === "withdrawn") {
        onStatusChanged({ status: "DRAFT" });
        if (outcome.isTypeSaved) onSaved(type);
      }
    },
    [surveyId, status, onSaved, onStatusChanged, requests],
  );

  const sendAgain = useCallback(async () => {
    if (isSaving.current) return;

    const started = visit.current;

    isSaving.current = true;
    setStep((current) => ({ ...current, isSaving: true }));

    const isSent = await requests.sendAgain(surveyId);

    if (started !== visit.current) return;

    isSaving.current = false;
    setStep((current) => ({
      isSaving: false,
      failure: isSent ? undefined : current.failure,
    }));

    if (isSent) onStatusChanged({ status: "READY_FOR_REVIEW" });
  }, [surveyId, onStatusChanged, requests]);

  return { ...step, change, sendAgain };
};
