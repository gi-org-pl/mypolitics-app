import { useBottomBarSpace } from "@/utils/dom/useBottomBarSpace";
import { SendForReviewButton } from "./SendForReviewButton/SendForReviewButton";
import { SendForReviewModal } from "./SendForReviewModal/SendForReviewModal";
import type { SubmitForReviewProps } from "./SubmitForReview.types";
import { useReviewFlow } from "./utils/useReviewFlow";
import { WithdrawReviewButton } from "./WithdrawReviewButton/WithdrawReviewButton";
import { WithdrawReviewModal } from "./WithdrawReviewModal/WithdrawReviewModal";

// Sending a quiz for review and withdrawing it, each after a confirmation:
// the send action while it is a draft, the withdraw action while it waits.
// The last of the header's actions on a computer, a bar at the bottom of the
// screen on a phone, which keeps its height of room after the end of the
// page so the footer is not left under it. An approved quiz has neither.
export const SubmitForReview = ({
  status,
  blockingCount,
  onRequestReview,
  onWithdraw,
}: SubmitForReviewProps) => {
  const flow = useReviewFlow(onRequestReview, onWithdraw);
  const barRef = useBottomBarSpace();

  if (status === "approved") return null;

  return (
    <div
      ref={barRef}
      className="fixed inset-x-0 bottom-0 z-30 flex flex-col gap-1 border-t border-gi-ash bg-white px-4 py-3 md:relative md:inset-auto md:z-auto md:items-end md:border-0 md:bg-transparent md:p-0"
    >
      {status === "in_review" ? (
        <WithdrawReviewButton onWithdraw={() => flow.open("withdraw")} />
      ) : (
        <SendForReviewButton
          blockingCount={blockingCount}
          onSend={() => flow.open("send")}
        />
      )}
      <SendForReviewModal
        isOpen={flow.modal === "send"}
        isSending={flow.isBusy}
        onConfirm={flow.confirm}
        onCancel={flow.close}
      />
      <WithdrawReviewModal
        isOpen={flow.modal === "withdraw"}
        isWithdrawing={flow.isBusy}
        onConfirm={flow.confirm}
        onCancel={flow.close}
      />
    </div>
  );
};
