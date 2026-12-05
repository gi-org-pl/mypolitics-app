import type { CSSProperties } from "react";

import { QUIZ_LEARN_MOVE_CLASS_NAME } from "@/constants/quiz-landing";

import type { QuizLearnMapAnswerProps } from "./QuizLearnMapAnswer.types";

// One answer of the map's illustration: a white pill with a disc in a brand
// colour and a bar. It slides in from the left when it comes in.
export const QuizLearnMapAnswer = ({
  color,
  widthClassName,
  isShown,
}: QuizLearnMapAnswerProps) => (
  <li
    data-shown={isShown}
    className={`flex h-10 items-center gap-2.5 rounded-full bg-white px-2.5 md:h-12 md:px-3 ${QUIZ_LEARN_MOVE_CLASS_NAME} ${isShown ? "opacity-100" : "-translate-x-6 opacity-0"}`}
  >
    <span
      className="size-5 shrink-0 rounded-full bg-(--answer-color) md:size-6"
      style={{ "--answer-color": color } as CSSProperties}
    />
    <span
      className={`h-3 rounded-full bg-gi-dark-ash md:h-3.5 ${widthClassName}`}
    />
  </li>
);
