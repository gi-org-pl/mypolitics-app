import { useState } from "react";

import type { ReviewModal } from "../SubmitForReview.types";

// Which confirmation is open and whether its action is on its way. The
// confirmation closes once the action has ended, done or not: a failed save
// or a conflict shows in the save status, and the draft stays as it was.
export const useReviewFlow = (
  onRequestReview: () => Promise<boolean>,
  onWithdraw: () => Promise<boolean>,
) => {
  const [modal, setModal] = useState<ReviewModal>();
  const [isBusy, setIsBusy] = useState(false);

  const confirm = async () => {
    setIsBusy(true);
    await (modal === "withdraw" ? onWithdraw() : onRequestReview());
    setIsBusy(false);
    setModal(undefined);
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
