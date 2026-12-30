import type { ReactNode, Ref } from "react";

export interface SceneStageProps {
  ref?: Ref<HTMLDivElement>;
  isOwn: boolean; // drawn from the reader's answers; false = from the example ones
  children: ReactNode;
}
