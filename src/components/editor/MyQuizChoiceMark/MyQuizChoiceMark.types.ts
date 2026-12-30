import type { MyQuizChoice } from "@/types/my-quizzes";

export interface MyQuizChoiceMarkProps {
  titleId: string; // of the quiz's title, which names the checkbox
  choice: MyQuizChoice;
}
