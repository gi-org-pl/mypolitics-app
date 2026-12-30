import { Checkbox } from "@gi-org-pl/athena";

import spinnerIcon from "@/assets/icons/spinner-ring.svg";
import { MY_QUIZ_CHECKBOX_CLASS_NAME } from "@/constants/my-quizzes";

import type { MyQuizChoiceMarkProps } from "./MyQuizChoiceMark.types";

// What a quiz of the author's list has in place of its "more" button while
// quizzes are chosen for review: a checkbox stretched over the whole card or
// row it sits in, which is `relative`; a spinner once the quiz is on its way;
// and an empty place when it cannot be chosen, so nothing beside it moves.
export const MyQuizChoiceMark = ({
  titleId,
  choice,
}: MyQuizChoiceMarkProps) => {
  if (choice.isSending)
    return (
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
        <img
          src={spinnerIcon}
          alt=""
          className="size-5 max-w-none animate-spin motion-reduce:animate-none"
        />
      </span>
    );

  if (!choice.canChoose)
    return <span aria-hidden="true" className="size-10 shrink-0" />;

  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
      <Checkbox
        size="big"
        aria-labelledby={titleId}
        checked={choice.isChosen}
        disabled={choice.isLocked}
        onCheckedChange={choice.onToggle}
        className={`${MY_QUIZ_CHECKBOX_CLASS_NAME} after:absolute after:inset-0 after:content-['']`}
      />
    </span>
  );
};
