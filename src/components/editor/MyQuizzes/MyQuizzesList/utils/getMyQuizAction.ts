import { PATHS } from "@/constants/paths";
import type { MyQuiz, MyQuizAction } from "@/types/my-quizzes";

import { MY_QUIZ_COPIED_STATUSES } from "../MyQuizzesList.constants";

// What pressing a quiz of the author's list does. A draft of this browser
// opens in the editor, also while it waits for review (the editor then
// shows it read-only). A quiz of the account that the author can work on -
// a draft, one sent back, and one the review closed, as the start of a new
// quiz - is copied into this browser first. A quiz of the account that
// waits or is published has nothing to open yet: no editor reads it from
// the API, and no address of its own page is known.
export const getMyQuizAction = (quiz: MyQuiz): MyQuizAction | undefined => {
  if (quiz.source === "device") {
    return { kind: "open", to: PATHS.editorDraft(quiz.id) };
  }

  return MY_QUIZ_COPIED_STATUSES.includes(quiz.status)
    ? { kind: "copy", quizId: quiz.id }
    : undefined;
};
