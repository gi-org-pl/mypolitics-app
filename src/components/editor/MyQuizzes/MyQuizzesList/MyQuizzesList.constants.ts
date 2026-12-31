import type { MyQuizLayout, MyQuizStatus } from "@/types/my-quizzes";

// Cards in a grid of two columns on a tablet and three from a laptop up,
// each as tall as its own content; rows one under another on a phone.
export const MY_QUIZZES_LIST_CLASS_NAMES: Record<MyQuizLayout, string> = {
  card: "grid w-full grid-cols-2 items-start gap-4 lg:grid-cols-3",
  row: "flex w-full flex-col gap-2",
};

// The places shown while the drafts are read.
export const MY_QUIZZES_SKELETON_KEYS = ["first", "second", "third"] as const;

// The account's quizzes that pressing copies into this browser to work on:
// a draft, one sent back, and one the review closed for good, as the start
// of a new quiz.
export const MY_QUIZ_COPIED_STATUSES: readonly MyQuizStatus[] = [
  "draft",
  "returned",
  "rejected",
  "removed",
];
