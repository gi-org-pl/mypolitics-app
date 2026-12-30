import { useLingui } from "@lingui/react/macro";

import { MY_QUIZ_TOOLTIP_CLASS_NAME } from "@/constants/my-quizzes";
import { QUIZ_TAGS } from "@/constants/quiz-tags";
import { AdminQuizMarks } from "./AdminQuizMarks/AdminQuizMarks";
import { SHOWN_TOPIC_COUNT } from "./AdminQuizTags.constants";
import type { AdminQuizTagsProps } from "./AdminQuizTags.types";

// The tags of a quiz: its topics by name, and the special ones as marks. They
// keep the right end of the line, whatever else stands in it, so they are
// found at a glance down the list.
export const AdminQuizTags = ({ topics, specialTags }: AdminQuizTagsProps) => {
  const { i18n } = useLingui();
  const names = topics.map((topic) => i18n._(QUIZ_TAGS[topic].label));
  const others = names.slice(SHOWN_TOPIC_COUNT);

  if (names.length + specialTags.length === 0) return null;

  return (
    <div className="flex min-w-0 grow items-center justify-end gap-3 xl:col-start-[tags] xl:row-start-1 xl:flex-col xl:items-start xl:gap-1">
      {names.length > 0 && (
        <span
          title={names.join(", ")}
          className={others.length > 0 ? MY_QUIZ_TOOLTIP_CLASS_NAME : ""}
        >
          {names.slice(0, SHOWN_TOPIC_COUNT).join(", ")}
          {others.length > 0 && (
            <>
              <span aria-hidden="true"> +{others.length}</span>
              <span className="sr-only">, {others.join(", ")}</span>
            </>
          )}
        </span>
      )}
      {specialTags.length > 0 && <AdminQuizMarks specialTags={specialTags} />}
    </div>
  );
};
