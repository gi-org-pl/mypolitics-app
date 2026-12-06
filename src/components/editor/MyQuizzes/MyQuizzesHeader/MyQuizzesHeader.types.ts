export interface MyQuizzesHeaderProps {
  count?: number; // the author's quizzes; none while they are read
  isImporting: boolean; // a quiz file is being read
  onImport: (file: File) => void;
}
