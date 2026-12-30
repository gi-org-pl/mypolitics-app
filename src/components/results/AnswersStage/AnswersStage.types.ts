import type { ReactNode, Ref } from "react";

import type { AnswerGroup } from "@/types/module-scene";
import type { SourceToss } from "@/utils/module-scene/answers/useSourceToss";

export interface AnswersStageProps {
  picker?: ReactNode; // what else the dialog can explain
  toy: ReactNode; // the picture of what is picked
  picked: string; // whose answers these are; another one starts at the top of the list
  verdict: string; // the result, in a few words
  rule: string; // why it is so, in one or two plain sentences
  groups: readonly AnswerGroup[]; // empty = the answers are not known, or not shown
  listRef: Ref<HTMLElement>;
  play: Pick<SourceToss, "tosses" | "isSettled">;
}
