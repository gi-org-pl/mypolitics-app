import { type CSSProperties, useId, useMemo } from "react";

import { MyQuizChoiceMark } from "@/components/editor/MyQuizChoiceMark/MyQuizChoiceMark";
import { MyQuizMenu } from "@/components/editor/MyQuizMenu/MyQuizMenu";
import { MyQuizStatus } from "@/components/editor/MyQuizStatus/MyQuizStatus";
import { MyQuizTitle } from "@/components/editor/MyQuizTitle/MyQuizTitle";
import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { QuizFactChip } from "@/components/shared/QuizFactChip/QuizFactChip";
import {
  MY_QUIZ_ACTION_FOCUS_CLASS_NAME,
  MY_QUIZ_FADED_CLASS_NAME,
  MY_QUIZ_NO_COLORS,
} from "@/constants/my-quizzes";
import { getQuizBackgroundBase } from "@/utils/quiz-background/getQuizBackgroundBase";
import { getQuizColors } from "@/utils/quiz-background/getQuizColors";

import type { MyQuizCardProps } from "./MyQuizCard.types";
import { MyQuizOrientationRow } from "./MyQuizOrientationRow/MyQuizOrientationRow";
import { useMyQuizFacts } from "./utils/useMyQuizFacts";

// A quiz of the author's list as the quiz card it will become (the "c+b"
// card of the home page): its own generated picture, the status and - for a
// draft of this browser - "Na tym urządzeniu" where the card has nothing,
// the round "more" button where it has the play mark, the title, the facts
// and the orientations peeking from the bottom edge. The title is the
// card's one link or button; while the menu is open the card rises over its
// neighbours, so the menu is never under the next card. While quizzes are
// chosen for review a checkbox takes the menu's place and the whole card
// toggles it.
export const MyQuizCard = ({
  quiz,
  preview,
  action,
  busy,
  choice,
  handlers,
}: MyQuizCardProps) => {
  const titleId = useId();
  const colors = preview?.colors ?? MY_QUIZ_NO_COLORS;
  const base = useMemo(
    () => getQuizBackgroundBase(getQuizColors(colors), "dark"),
    [colors],
  );
  const facts = useMyQuizFacts(quiz, preview);

  return (
    <article
      aria-labelledby={titleId}
      aria-busy={choice?.isSending}
      className={`group relative isolate flex w-full flex-col rounded-3xl bg-mp-dark-teal text-white transition-shadow duration-200 hover:shadow-[0_12px_24px_-8px_rgb(0_30_36/0.5)] has-[[aria-expanded=true]]:z-30 motion-reduce:transition-none ${MY_QUIZ_ACTION_FOCUS_CLASS_NAME} ${choice?.isChosen ? "outline-3 outline-offset-2 outline-solid outline-gi-primary" : ""} ${quiz.status === "replaced" ? MY_QUIZ_FADED_CLASS_NAME : ""}`}
      style={{ "--my-quiz-base": base } as CSSProperties}
    >
      <div className="absolute inset-0 -z-10 overflow-hidden rounded-3xl">
        <QuizBackground slug={quiz.id} colors={colors} mode="dark" />
      </div>
      <div className="flex flex-1 flex-col gap-3 px-6 pt-6 pb-3">
        <div className="flex min-h-10 items-center gap-2">
          <div className="min-w-0 flex-1">
            <MyQuizStatus
              status={quiz.status}
              isOnDevice={quiz.source === "device"}
              layout="card"
            />
          </div>
          {choice ? (
            <MyQuizChoiceMark titleId={titleId} choice={choice} />
          ) : (
            <MyQuizMenu
              quiz={quiz}
              layout="card"
              isBusy={busy !== undefined}
              handlers={handlers}
            />
          )}
        </div>
        <MyQuizTitle
          id={titleId}
          title={quiz.title}
          action={action}
          isCopying={busy === "copy"}
          onCopy={handlers.onCopy}
          layout="card"
        />
        {facts.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {facts.map((fact) => (
              <QuizFactChip
                key={fact.key}
                icon={fact.icon}
                label={fact.label}
                accessibleLabel={fact.accessibleLabel}
              />
            ))}
          </ul>
        )}
      </div>
      <MyQuizOrientationRow orientations={preview?.orientations ?? []} />
    </article>
  );
};
