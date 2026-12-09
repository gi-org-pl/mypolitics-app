import type { CSSProperties } from "react";

import { QUIZ_LEARN_GATHER_CLASS_NAME } from "@/constants/quiz-landing";

import type { QuizLearnIdentityPieceProps } from "./QuizLearnIdentityPiece.types";

// One piece in a colour of the quiz: apart, turned, until it joins the
// others in the middle and fades into the avatar.
export const QuizLearnIdentityPiece = ({
  piece,
  color,
  isGathered,
}: QuizLearnIdentityPieceProps) => (
  <span
    data-gathered={isGathered}
    className={`absolute top-1/2 left-1/2 -mt-(--piece-half-height) -ml-(--piece-half-width) h-(--piece-height) w-(--piece-width) rounded-(--piece-radius) bg-(--piece-color) ${QUIZ_LEARN_GATHER_CLASS_NAME} ${isGathered ? "[transform:scale(0.4)] opacity-0" : "[transform:translate(var(--piece-x),var(--piece-y))_rotate(var(--piece-rotation))]"}`}
    style={
      {
        "--piece-x": `${piece.x}px`,
        "--piece-y": `${piece.y}px`,
        "--piece-rotation": `${piece.rotation}deg`,
        "--piece-width": `${piece.width}px`,
        "--piece-height": `${piece.height}px`,
        "--piece-half-width": `${piece.width / 2}px`,
        "--piece-half-height": `${piece.height / 2}px`,
        "--piece-radius": `${piece.radius}px`,
        "--piece-color": color,
      } as CSSProperties
    }
  />
);
