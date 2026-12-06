import { PATHS } from "@/constants/paths";
import type { MyQuiz, MyQuizAction } from "@/types/my-quizzes";

// What pressing a quiz of the author's list does. A draft of this browser
// opens in the editor, also while it waits for review (the editor then
// shows it read-only). A draft or a returned quiz of the account is copied
// into this browser first, where the editor can work on it. A quiz of the
// account that waits or is approved has nothing to open yet: no editor
// reads it from the API, and no address of its own page is known.
export const getMyQuizAction = (quiz: MyQuiz): MyQuizAction | undefined => {
  if (quiz.source === "device") {
    return { kind: "open", to: PATHS.editorDraft(quiz.id) };
  }

  return quiz.status === "draft" || quiz.status === "returned"
    ? { kind: "copy", quizId: quiz.id }
    : undefined;
};
