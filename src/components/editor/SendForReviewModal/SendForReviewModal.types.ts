export interface SendForReviewModalProps {
  isOpen: boolean;
  count?: number; // how many quizzes are sent together, one when left out
  isSending: boolean; // the pending save and the send are on their way
  onConfirm: () => void;
  onCancel: () => void;
}
