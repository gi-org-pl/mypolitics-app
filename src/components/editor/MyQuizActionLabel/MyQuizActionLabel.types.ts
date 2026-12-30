import type { ReactNode } from "react";

import type { MyQuizAction } from "@/types/my-quizzes";

export interface MyQuizActionLabelProps {
  action?: MyQuizAction; // none: the words alone
  isCopying?: boolean; // the copy the button starts is on its way
  onCopy: (quizId: string) => void;
  children: ReactNode;
}
