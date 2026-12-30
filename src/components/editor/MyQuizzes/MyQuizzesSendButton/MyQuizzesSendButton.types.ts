export interface MyQuizzesSendButtonProps {
  isLoading: boolean; // the drafts are checked before the list opens for it
  isDisabled: boolean; // a task runs on one of the quizzes
  onOpen: () => void;
}
