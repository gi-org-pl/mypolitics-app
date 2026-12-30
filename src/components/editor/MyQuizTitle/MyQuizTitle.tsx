import { useLingui } from "@lingui/react/macro";

import { MyQuizActionLabel } from "@/components/editor/MyQuizActionLabel/MyQuizActionLabel";

import {
  MY_QUIZ_TITLE_CLASS_NAMES,
  MY_QUIZ_UNTITLED_CLASS_NAMES,
} from "./MyQuizTitle.constants";
import type { MyQuizTitleProps } from "./MyQuizTitle.types";

// The title of a quiz of the author's list, which is also the quiz's main
// action where it has one.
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
      <MyQuizActionLabel
        action={action}
        isCopying={isCopying}
        onCopy={onCopy}
      >
        {text}
      </MyQuizActionLabel>
    </h3>
  );
};
