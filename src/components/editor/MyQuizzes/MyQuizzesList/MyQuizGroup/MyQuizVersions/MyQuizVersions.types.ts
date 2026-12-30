import type { MyQuiz } from "@/types/my-quizzes";

import type { MyQuizGroupProps } from "../MyQuizGroup.types";

export interface MyQuizVersionsProps
  extends Pick<
    MyQuizGroupProps,
    "layout" | "busy" | "failures" | "handlers" | "onDismissFailure"
  > {
  id: string; // for the button that opens them
  versions: MyQuiz[]; // without the newest, newest first
  live?: MyQuiz; // the version people take
  title: string; // of the quiz they are under
}
