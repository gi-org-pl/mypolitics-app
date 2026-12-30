import type { MyQuizItemProps } from "../../../MyQuizItem/MyQuizItem.types";

export interface MyQuizVersionProps
  extends Pick<
    MyQuizItemProps,
    "quiz" | "layout" | "busy" | "failure" | "handlers" | "onDismissFailure"
  > {
  number: number; // from the oldest version, which is 1
  isLive: boolean; // people take this one
  title: string; // of the quiz it is under
}
