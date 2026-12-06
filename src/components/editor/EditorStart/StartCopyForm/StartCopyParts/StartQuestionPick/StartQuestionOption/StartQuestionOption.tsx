import { Checkbox } from "@gi-org-pl/athena";

import type { StartQuestionOptionProps } from "./StartQuestionOption.types";

// One question of the source to tick; its text is the label of the tick.
export const StartQuestionOption = ({
  text,
  isChecked,
  onToggle,
}: StartQuestionOptionProps) => (
  <li>
    <label className="flex cursor-pointer items-start gap-2.5 rounded-lg px-1 py-1.5 hover:bg-gi-ash">
      <Checkbox size="big" checked={isChecked} onCheckedChange={onToggle} />
      <span className="min-w-0 flex-1 text-sm leading-5 wrap-break-word text-gi-primary">
        {text}
      </span>
    </label>
  </li>
);
