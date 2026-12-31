import { useCallback, useRef, useState } from "react";

import { ADMIN_QUIZ_MOVE_STATUS } from "@/constants/admin";
import { changeSurveyStatus } from "@/services/admin/client/changeSurveyStatus";
import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { setSurveyOwner } from "@/services/admin/client/setSurveyOwner";
import type {
  AdminFailure,
  AdminQuizDialog,
  AdminQuizMove,
  AdminQuizNotice,
  SurveyOwnerOutcome,
  SurveyReviewStatus,
  SurveyStatusChange,
  SurveyStatusChangeOutcome,
} from "@/types/admin";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";

export interface AdminQuizRequests {
  changeStatus: (
    surveyId: string,
    status: SurveyReviewStatus,
    reason: string,
  ) => Promise<SurveyStatusChangeOutcome>;
  setOwner: (
    surveyId: string,
    accountId: string | null,
    reason: string,
  ) => Promise<SurveyOwnerOutcome>;
}

const REQUESTS: AdminQuizRequests = {
  changeStatus: (surveyId, status, reason) =>
    changeSurveyStatus(getAdminHttpClient(), surveyId, status, reason),
  setOwner: (surveyId, accountId, reason) =>
    setSurveyOwner(getAdminHttpClient(), surveyId, accountId, reason),
};

// The steps of the review view: one dialog open at a time, one request at a
// time. Done, the dialog closes and the view says what happened. A conflict
// (the quiz changed meanwhile) closes it too: the quiz is read again and the
// view says so. Any other failure keeps the dialog open with its words, so
// the step can be tried again. While a request runs the dialog cannot be
// closed, so its answer always lands in the dialog that sent it.
export const useAdminQuizActions = ({
  surveyId,
  onChanged,
  onOwnerChanged,
  onConflict,
  requests = REQUESTS,
}: {
  surveyId: string;
  onChanged: (change: SurveyStatusChange) => void;
  onOwnerChanged?: (ownerAccountId: string | undefined) => void;
  onConflict: () => void;
  requests?: AdminQuizRequests;
}) => {
  const [dialog, setDialog] = useState<AdminQuizDialog>();
  const [isSending, setIsSending] = useState(false);
  const [failure, setFailure] = useState<AdminFailure>();
  const [notice, setNotice] = useState<AdminQuizNotice>();
  const sending = useRef(false);

  const open = useCallback((next: AdminQuizDialog) => {
    setFailure(undefined);
    setDialog(next);
  }, []);

  const close = useCallback(() => {
    if (sending.current) return;

    setDialog(undefined);
    setFailure(undefined);
  }, []);

  const begin = () => {
    sending.current = true;
    setIsSending(true);
    setFailure(undefined);
  };

  const end = () => {
    sending.current = false;
    setIsSending(false);
  };

  const settle = (outcome: AdminFailure) => {
    end();

    if (outcome.kind === "conflict") {
      close();
      setNotice("conflict");
      onConflict();
    } else setFailure(outcome);
  };

  const move = async (chosen: AdminQuizMove, reason: string) => {
    begin();

    const outcome = await requests.changeStatus(
      surveyId,
      ADMIN_QUIZ_MOVE_STATUS[chosen],
      reason.trim(),
    );

    if (outcome.kind !== "changed") return settle(outcome);

    if (chosen === "approve") sendPosthogEvent("quiz_published");
    end();
    close();
    setNotice(chosen);
    onChanged(outcome.change);
  };

  // An account, or null for no owner.
  const assignOwner = async (accountId: string | null, reason: string) => {
    begin();

    const outcome = await requests.setOwner(surveyId, accountId, reason.trim());

    if (outcome.kind !== "assigned") return settle(outcome);

    end();
    close();
    setNotice(accountId === null ? "owner-cleared" : "owner");
    onOwnerChanged?.(accountId ?? undefined);
  };

  return {
    dialog,
    isSending,
    failure,
    notice,
    open,
    close,
    move,
    assignOwner,
  };
};
