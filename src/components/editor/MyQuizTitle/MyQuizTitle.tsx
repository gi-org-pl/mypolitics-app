import { useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import { MY_QUIZ_ACTION_CLASS_NAME } from "@/constants/my-quizzes";

import {
  MY_QUIZ_TITLE_CLASS_NAMES,
  MY_QUIZ_UNTITLED_CLASS_NAMES,
} from "./MyQuizTitle.constants";
import type { MyQuizTitleProps } from "./MyQuizTitle.types";

// The title of a quiz of the author's list, and the quiz's main action: a
// link into the editor, or a button that copies a quiz of the account into
// this browser first. Either covers the whole card or row it sits in. A quiz
// without an action keeps a plain title. The button is held to the width of
// the title: unlike a link, it would grow to its longest word.
export const MyQuizTitle = ({
  id,
  title,
  action,
  isCopying = false,
  onCopy,
  layout,
}: MyQuizTitleProps) => {
  const { t } = useLingui();
  const text = title ?? t`Bez tytułu`;
  const className = `${MY_QUIZ_TITLE_CLASS_NAMES[layout]} ${title ? "" : MY_QUIZ_UNTITLED_CLASS_NAMES[layout]}`;

  return (
    <h3 id={id} className={className}>
      {action?.kind === "open" && (
        <Link
          to={action.to}
          data-my-quiz-action
          className={MY_QUIZ_ACTION_CLASS_NAME}
        >
          {text}
        </Link>
      )}
      {action?.kind === "copy" && (
        <button
          type="button"
          data-my-quiz-action
          aria-busy={isCopying}
          disabled={isCopying}
          onClick={() => onCopy(action.quizId)}
          className={`${MY_QUIZ_ACTION_CLASS_NAME} max-w-full cursor-pointer disabled:cursor-progress`}
        >
          {text}
        </button>
      )}
      {action === undefined && text}
    </h3>
  );
};
