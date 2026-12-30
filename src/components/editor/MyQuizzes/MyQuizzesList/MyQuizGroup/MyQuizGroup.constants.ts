import type { MyQuizLayout } from "@/types/my-quizzes";

// The panel a quiz with earlier versions shares with them, in the colour of a
// phone's row, and the place under the card or row where they are.
export const MY_QUIZ_GROUP_CLASS_NAMES: Record<MyQuizLayout, string> = {
  card: "rounded-3xl bg-gi-ash",
  row: "rounded-[20px] bg-gi-ash",
};
export const MY_QUIZ_GROUP_VERSIONS_CLASS_NAMES: Record<MyQuizLayout, string> =
  {
    card: "p-3",
    row: "p-2",
  };
