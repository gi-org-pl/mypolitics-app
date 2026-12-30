import type { ReactNode, Ref } from "react";

export interface SceneStageProps {
  ref?: Ref<HTMLDivElement>;
  // Drawn from the reader's answers; false = from the sample ones, absent =
  // the picture is the same whatever the reader answers.
  isOwn?: boolean;
  children: ReactNode;
}
