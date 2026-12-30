import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import { QuizOptionPicture } from "@/components/shared/QuizOptionPicture/QuizOptionPicture";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { QUIZ_SPECIAL_TAGS } from "@/constants/quiz-tags";

import { MARK_COLOR } from "./AdminQuizMarks.constants";
import type { AdminQuizMarksProps } from "./AdminQuizMarks.types";

// The special tags of a quiz as the pictures the filter shows them by. Their
// names come out under the pointer, on a press and with the keyboard focus.
// It stands above the link that covers the row.
export const AdminQuizMarks = ({ specialTags }: AdminQuizMarksProps) => {
  const { t, i18n } = useLingui();
  const [isOpen, setIsOpen] = useState(false);
  const names = specialTags
    .map((tag) => i18n._(QUIZ_SPECIAL_TAGS[tag].label))
    .join(", ");

  return (
    <button
      type="button"
      aria-label={t`Oznaczenia: ${names}`}
      onClick={() => setIsOpen(true)}
      onFocus={() => setIsOpen(true)}
      onBlur={() => setIsOpen(false)}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onKeyDown={({ key }) => {
        if (key === "Escape") setIsOpen(false);
      }}
      className={`relative z-10 flex shrink-0 gap-1 rounded-full ${isOpen ? "z-20" : ""} ${FOCUS_CLASS_NAME}`}
    >
      {specialTags.map((tag) => (
        <span key={tag} className="flex size-5">
          <QuizOptionPicture
            icon={{ ...QUIZ_SPECIAL_TAGS[tag].icon, color: MARK_COLOR }}
          />
        </span>
      ))}
      {isOpen && (
        <span
          aria-hidden="true"
          className="absolute right-0 bottom-full mb-1.5 w-max max-w-56 rounded-xl bg-gi-primary px-3 py-1.5 text-left text-[13px] leading-4.5 font-bold text-white xl:right-auto xl:left-0"
        >
          {names}
        </span>
      )}
    </button>
  );
};
