// One fact of a quiz, as a chip shows it.
export interface QuizFact {
  key: "questions" | "time" | "takers";
  icon: string; // the address of its icon
  label: string;
}
