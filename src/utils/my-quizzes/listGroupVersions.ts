import type { MyQuiz, MyQuizGroup } from "@/types/my-quizzes";

// Every version of a quiz of the author's list, newest first.
export const listGroupVersions = ({
  front,
  earlier,
}: Pick<MyQuizGroup, "front" | "earlier">): MyQuiz[] => [front, ...earlier];
