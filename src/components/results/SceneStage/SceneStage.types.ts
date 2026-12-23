import type { ReactNode } from "react";

export interface SceneStageProps {
  toy: ReactNode; // the module itself
  controls: ReactNode; // what the person presses beside it
  line: string; // what just happened, in one sentence of at most two lines
}
