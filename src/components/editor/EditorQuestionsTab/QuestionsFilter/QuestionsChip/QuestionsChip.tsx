import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";

import type { QuestionsChipProps } from "./QuestionsChip.types";

// One chip of the list of Pytania: a 40 px pill with the name in bold and
// the number of questions after it. The chosen one is filled.
export const QuestionsChip = ({
  name,
  count,
  isActive,
  onSelect,
}: QuestionsChipProps) => (
  <button
    type="button"
    aria-pressed={isActive}
    onClick={onSelect}
    className={`flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-base leading-4.75 whitespace-nowrap ${isActive ? "border-gi-primary bg-gi-primary text-white" : "border-gi-dark-ash bg-white text-gi-primary hover:bg-gi-ash"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
  >
    <span className="font-bold">{name}</span>
    <span className={isActive ? "text-white/75" : "text-gi-primary/50"}>
      {count}
    </span>
  </button>
);
