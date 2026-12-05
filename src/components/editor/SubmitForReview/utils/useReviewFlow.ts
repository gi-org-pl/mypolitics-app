import { useState } from "react";

import type { ReviewModal } from "../SubmitForReview.types";

// Which confirmation is open and whether its action is on its way. The
// confirmation closes once the action has ended, done or not - also when it
// threw: a failed save or a conflict shows in the save status, and the draft
// stays as it was.
export const useReviewFlow = (
  onRequestReview: () => Promise<boolean>,
  onWithdraw: () => Promise<boolean>,
) => {
  const [modal, setModal] = useState<ReviewModal>();
  const [isBusy, setIsBusy] = useState(false);

  const confirm = async () => {
    setIsBusy(true);
    try {
      await (modal === "withdraw" ? onWithdraw() : onRequestReview());
    } catch {
      // The provider reports a failure in the save status; a throw has no
      // more to say here than "not done".
    } finally {
      setIsBusy(false);
      setModal(undefined);
    }
  };

  return {
    modal,
    isBusy,
    open: setModal,
    close: () => {
      if (!isBusy) setModal(undefined);
    },
    confirm,
  };
};
