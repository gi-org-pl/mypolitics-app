export interface MyQuizAlertProps {
  message: string;
  isFramed?: boolean; // a panel of its own, not on a quiz's panel
  onRetry?: () => void; // none when trying again cannot help
  onDismiss: () => void;
}
