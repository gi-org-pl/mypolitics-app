import { QUIZ_START_WATCHED_ATTRIBUTE } from "@/constants/quiz-landing";
import { QuizStartLink } from "../QuizStartLink/QuizStartLink";

import { STICKY_ROOM_CLASS_NAME } from "./QuizStickyStart.constants";
import type { QuizStickyStartProps } from "./QuizStickyStart.types";
import { useStartLinksInView } from "./utils/useStartLinksInView";
import { useStickyRoom } from "./utils/useStickyRoom";

// On a phone the primary action stays at hand: a bar fixed to the bottom of
// the screen, white at 95% with a hairline on top. It slides away while
// another start link of the page is on screen - under the example result or
// in the closing band - and cannot be reached while away. The page keeps
// room for it at the bottom. From the tablet up there is no bar.
export const QuizStickyStart = ({ start }: QuizStickyStartProps) => {
  const isAway = useStartLinksInView(QUIZ_START_WATCHED_ATTRIBUTE);

  useStickyRoom(STICKY_ROOM_CLASS_NAME);

  return (
    <div
      inert={isAway}
      data-away={isAway}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-gi-dark-ash bg-white/95 p-3 transition-transform duration-300 ease-in-out motion-reduce:transition-none md:hidden ${isAway ? "translate-y-full" : ""}`}
    >
      <QuizStartLink start={start} appearance="bar" isWatched={false} />
    </div>
  );
};
