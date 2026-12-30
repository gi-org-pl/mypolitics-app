import type { MyQuizGroup, MyQuizzesFilter } from "@/types/my-quizzes";

import type { MyQuizzesListProps } from "../MyQuizzesList.types";

export interface MyQuizGroupProps
  extends Pick<
    MyQuizzesListProps,
    | "layout"
    | "busy"
    | "getChoice"
    | "loadPreview"
    | "handlers"
    | "onDismissFailure"
  > {
  group: MyQuizGroup;
  filter: MyQuizzesFilter;
  failures: NonNullable<MyQuizzesListProps["failures"]>;
}
