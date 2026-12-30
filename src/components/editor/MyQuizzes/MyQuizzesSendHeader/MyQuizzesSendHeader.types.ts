import type { RefObject } from "react";

export interface MyQuizzesSendHeaderProps {
  titleRef?: RefObject<HTMLHeadingElement | null>;
  chosenCount: number;
  total: number; // the quizzes that can be sent
  isSending: boolean;
}
