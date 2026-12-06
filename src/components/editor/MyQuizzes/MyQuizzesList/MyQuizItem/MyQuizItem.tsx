import { useLingui } from "@lingui/react/macro";

import { MyQuizCard } from "./MyQuizCard/MyQuizCard";
import type { MyQuizItemProps } from "./MyQuizItem.types";
import { MyQuizNote } from "./MyQuizNote/MyQuizNote";
import { MyQuizRow } from "./MyQuizRow/MyQuizRow";
import { getMyQuizAction } from "./utils/getMyQuizAction";
import { useMyQuizPreview } from "./utils/useMyQuizPreview";

// One quiz of the author's list: its card on a computer or its row on a
// phone, with its picture read once it is on the page. A returned quiz sits
// on a light panel that carries the reviewer's note under it; only the
// account returns quizzes, so "Popraw" copies it into this browser.
export const MyQuizItem = ({
  quiz,
  layout,
  isCopying,
  loadPreview,
  onCopy,
}: MyQuizItemProps) => {
  const { t } = useLingui();
  const preview = useMyQuizPreview(quiz, loadPreview);
  const action = getMyQuizAction(quiz);
  const note = quiz.status === "returned" ? quiz.reviewNote : undefined;
  const entry = { quiz, preview, action, isCopying, onCopy };

  return (
    <div
      className={`flex w-full flex-col ${note ? `bg-mp-orange/10 ring-1 ring-mp-orange/25 ring-inset ${layout === "card" ? "rounded-3xl" : "rounded-[20px]"}` : ""}`}
    >
      {layout === "card" ? <MyQuizCard {...entry} /> : <MyQuizRow {...entry} />}
      {note && (
        <MyQuizNote
          note={note}
          title={quiz.title ?? t`Bez tytułu`}
          layout={layout}
          isCopying={isCopying}
          onFix={() => onCopy(quiz.id)}
        />
      )}
    </div>
  );
};
