export interface BuildChatProps {
  title: string;
  questions: readonly string[]; // the texts of all its questions
  resultCount: number;
  isShown: boolean;
  onPaste: () => void;
}
