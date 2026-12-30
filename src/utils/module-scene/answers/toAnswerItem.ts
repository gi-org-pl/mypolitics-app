import type { AnswerItem, OrientationAnswer } from "@/types/module-scene";

// An answer as the dialog lists it. One that gave nothing has no effect.
export const toAnswerItem = (
  { questionId, thesis, answer, kind }: OrientationAnswer,
  effect?: string,
): AnswerItem => ({ id: questionId, thesis, answer, kind, effect });
