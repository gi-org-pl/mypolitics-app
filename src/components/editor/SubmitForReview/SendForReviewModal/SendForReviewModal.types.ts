export interface SendForReviewModalProps {
  isOpen: boolean;
  isSending: boolean; // the pending save and the send are on their way
  onConfirm: () => void;
  onCancel: () => void;
}
