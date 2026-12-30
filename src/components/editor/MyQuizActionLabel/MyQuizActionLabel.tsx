import { Link } from "react-router";

import { MY_QUIZ_ACTION_CLASS_NAME } from "@/constants/my-quizzes";

import type { MyQuizActionLabelProps } from "./MyQuizActionLabel.types";

// The words that open a quiz of the author's list: a link into the editor,
// or a button that copies a quiz of the account into this browser first.
// Either covers the whole card or row it sits in. The button is held to the
// width of its place: unlike a link, it would grow to its longest word.
export const MyQuizActionLabel = ({
  action,
  isCopying = false,
  onCopy,
  children,
}: MyQuizActionLabelProps) => {
  if (!action) return children;

  return action.kind === "open" ? (
    <Link
      to={action.to}
      data-my-quiz-action
      className={MY_QUIZ_ACTION_CLASS_NAME}
    >
      {children}
    </Link>
  ) : (
    <button
      type="button"
      data-my-quiz-action
      aria-busy={isCopying}
      disabled={isCopying}
      onClick={() => onCopy(action.quizId)}
      className={`${MY_QUIZ_ACTION_CLASS_NAME} max-w-full cursor-pointer disabled:cursor-progress`}
    >
      {children}
    </button>
  );
};
