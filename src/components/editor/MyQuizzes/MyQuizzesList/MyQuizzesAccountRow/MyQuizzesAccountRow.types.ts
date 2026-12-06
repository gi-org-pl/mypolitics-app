export interface MyQuizzesAccountRowProps {
  state: "signed-out" | "failed";
  onRetry: () => void;
}
